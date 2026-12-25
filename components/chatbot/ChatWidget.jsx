"use client";

import { useEffect, useRef, useState } from "react";
import BrandMark from "../ui/BrandMark";
import styles from "./ChatWidget.module.css";
import { downloadDevisPdf, generateDevisFromChat } from "../../services/devis";
import { sendChatMessage } from "../../services/chatbot";

const DEFAULT_ASSISTANT_MESSAGE =
  "Bonjour, je suis l’assistant SmartDex. Je peux vous aider à choisir une solution digitale, répondre à vos questions, ou vous guider vers un devis.";

function normalizeMessage(message) {
  if (!message?.content?.trim()) return null;

  return {
    role: message.role === "assistant" ? "assistant" : "user",
    content: message.content.trim(),
  };
}

function detectPreferredLanguage(messages) {
  const browserLanguage =
    typeof navigator !== "undefined" ? navigator.language : "";
  const conversationText = messages
    .map((message) => message?.content || "")
    .join(" ")
    .toLowerCase();

  if (browserLanguage.toLowerCase().startsWith("fr")) {
    return "fr";
  }

  if (
    /\b(bonjour|devis|projet|site|application|besoin|reservation|réservation)\b/.test(
      conversationText
    )
  ) {
    return "fr";
  }

  return "fr";
}

function buildDevisPayload(messages) {
  const normalizedMessages = messages
    .map(normalizeMessage)
    .filter(Boolean)
    .filter((message) => message.role === "user");

  return {
    messages: normalizedMessages,
    client_name: "",
    client_email: "",
    client_phone: "",
    preferred_language: detectPreferredLanguage(normalizedMessages),
  };
}

function formatCurrency(value, currency = "MAD") {
  if (value === null || value === undefined || value === "") return "—";

  const numericValue = Number(value);

  if (Number.isNaN(numericValue)) return value;

  try {
    return new Intl.NumberFormat("fr-MA", {
      style: "currency",
      currency,
      maximumFractionDigits: 0,
    }).format(numericValue);
  } catch {
    return `${numericValue} ${currency}`;
  }
}

function safeArray(value) {
  return Array.isArray(value) ? value : [];
}

function createId() {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }

  return `chat-${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

function isUuid(value) {
  return /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(
    value || ""
  );
}

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [sessionId, setSessionId] = useState("");
  const [messages, setMessages] = useState([
    {
      id: createId(),
      role: "assistant",
      content: DEFAULT_ASSISTANT_MESSAGE,
    },
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isGeneratingDevis, setIsGeneratingDevis] = useState(false);
  const [isDownloadingDevisPdf, setIsDownloadingDevisPdf] = useState(false);
  const [devisResult, setDevisResult] = useState(null);
  const [devisError, setDevisError] = useState("");
  const [devisPdfError, setDevisPdfError] = useState("");
  const messagesEndRef = useRef(null);
  const textareaRef = useRef(null);
  const launcherRef = useRef(null);
  const isGeneratingDevisRef = useRef(false);
  const isDownloadingDevisPdfRef = useRef(false);

  const userMessages = messages.filter(
    (message) => message.role === "user" && message.content?.trim()
  );
  const generatedEstimate = devisResult?.estimate || {};
  const generatedQuote = devisResult?.quote || {};
  const generatedLineItems = safeArray(generatedQuote?.line_items);
  const generatedIncludedGroups = safeArray(generatedQuote?.included_groups);
  const clarificationQuestions = safeArray(
    devisResult?.clarification_questions
  );
  const costDrivers = safeArray(generatedEstimate?.cost_drivers);
  const devisId =
    devisResult?.id || devisResult?.request_id || devisResult?.request?.id;
  const devisAccessToken =
    devisResult?.access_token || devisResult?.request?.access_token;
  const canDownloadPdf = Boolean(devisId && devisAccessToken);

  useEffect(() => {
    let existingSessionId = localStorage.getItem("smartdex_chat_session_id");

    if (!isUuid(existingSessionId)) {
      existingSessionId = "";
      localStorage.removeItem("smartdex_chat_session_id");
    }

    setSessionId(existingSessionId);
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  useEffect(() => {
    const openChatbot = (event) => {
      setIsOpen(true);
      if (event.detail?.message) {
        setInput(event.detail.message);
        window.setTimeout(() => {
          const textarea = textareaRef.current;
          if (!textarea) return;
          textarea.style.height = "auto";
          textarea.style.height = `${Math.min(textarea.scrollHeight + 2, 140)}px`;
        }, 80);
      }
      window.setTimeout(() => textareaRef.current?.focus(), 80);
    };

    window.addEventListener("smartdex:open-chat", openChatbot);

    return () => {
      window.removeEventListener("smartdex:open-chat", openChatbot);
    };
  }, []);

  const closeChat = () => {
    setIsOpen(false);
    window.setTimeout(() => launcherRef.current?.focus(), 0);
  };

  const autoResizeTextarea = () => {
    const textarea = textareaRef.current;
    if (!textarea) return;

    textarea.style.height = "auto";
    textarea.style.height = `${Math.min(textarea.scrollHeight + 2, 140)}px`;
  };

  const handleInputChange = (e) => {
    setInput(e.target.value);
    requestAnimationFrame(autoResizeTextarea);
  };

  const sendMessage = async () => {
    const trimmed = input.trim();
    if (!trimmed || isLoading) return;

    const userMessage = {
      id: createId(),
      role: "user",
      content: trimmed,
    };

    const nextMessages = [...messages, userMessage];
    setMessages(nextMessages);
    setInput("");
    setIsLoading(true);

    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
    }

    try {
      let data;
      const conversationId = isUuid(sessionId) ? sessionId : "";

      try {
        data = await sendChatMessage({
          message: trimmed,
          conversationId,
        });
      } catch (error) {
        if (error?.status !== 404 || !conversationId) {
          throw error;
        }

        localStorage.removeItem("smartdex_chat_session_id");
        setSessionId("");
        data = await sendChatMessage({ message: trimmed });
      }

      const assistantMessage = {
        id: createId(),
        role: "assistant",
        content: data.answer,
      };

      if (data.conversation_id && data.conversation_id !== sessionId) {
        localStorage.setItem("smartdex_chat_session_id", data.conversation_id);
        setSessionId(data.conversation_id);
      }

      setMessages((prev) => [...prev, assistantMessage]);
    } catch (error) {
      setMessages((prev) => [
        ...prev,
        {
          id: createId(),
          role: "assistant",
          content:
            "Je rencontre un problème technique pour le moment. Vous pouvez nous contacter directement via le formulaire ou demander un devis.",
        },
      ]);
      if (process.env.NODE_ENV === "development") {
        console.warn("Chatbot request failed:", error?.status || "unknown");
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await sendMessage();
  };

  const handleKeyDown = async (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      await sendMessage();
    }
  };

  const resetConversation = () => {
    localStorage.removeItem("smartdex_chat_session_id");
    setSessionId("");
    setMessages([
      {
        id: createId(),
        role: "assistant",
        content: DEFAULT_ASSISTANT_MESSAGE,
      },
    ]);
    setInput("");
    setDevisResult(null);
    setDevisError("");
    setDevisPdfError("");
    isGeneratingDevisRef.current = false;
    isDownloadingDevisPdfRef.current = false;
    setIsGeneratingDevis(false);
    setIsDownloadingDevisPdf(false);
  };

  const handleGenerateDevis = async () => {
    if (isGeneratingDevisRef.current || isLoading) return;

    const payload = buildDevisPayload(messages);

    if (!payload.messages.length) {
      setDevisError(
        "Ajoutez quelques détails sur votre projet avant de générer un devis."
      );
      setDevisResult(null);
      return;
    }

    isGeneratingDevisRef.current = true;
    setIsGeneratingDevis(true);
    setDevisError("");
    setDevisPdfError("");

    try {
      const response = await generateDevisFromChat(payload);
      const normalizedResponse =
        response?.status ||
        response?.estimate ||
        response?.quote ||
        response?.clarification_questions
          ? {
              ...response,
              status:
                response?.status ||
                (response?.clarification_questions?.length
                  ? "needs_clarification"
                  : "processed"),
            }
          : { status: "failed" };

      setDevisResult(normalizedResponse);
    } catch (error) {
      console.error("Generate devis error status:", error?.status || "unknown");
      setDevisResult({ status: "failed" });
      setDevisError(
        error?.message ||
          "Impossible de générer le devis pour le moment. Veuillez réessayer."
      );
    } finally {
      isGeneratingDevisRef.current = false;
      setIsGeneratingDevis(false);
    }
  };

  const handleDownloadDevisPdf = async () => {
    if (isDownloadingDevisPdfRef.current || !canDownloadPdf) return;

    isDownloadingDevisPdfRef.current = true;
    setIsDownloadingDevisPdf(true);
    setDevisPdfError("");

    try {
      const blob = await downloadDevisPdf({
        devisId,
        accessToken: devisAccessToken,
        pdfUrl: devisResult?.pdf_url,
      });
      const objectUrl = URL.createObjectURL(blob);
      const link = document.createElement("a");

      link.href = objectUrl;
      link.download = `smartdex-devis-${devisId}.pdf`;
      document.body.appendChild(link);
      link.click();
      link.remove();

      window.setTimeout(() => URL.revokeObjectURL(objectUrl), 1000);
    } catch (error) {
      setDevisPdfError(
        error?.message ||
          "Impossible de télécharger le PDF pour le moment. Veuillez réessayer."
      );
    } finally {
      isDownloadingDevisPdfRef.current = false;
      setIsDownloadingDevisPdf(false);
    }
  };

  return (
    <>
      {!isOpen && (
        <button
          type="button"
          ref={launcherRef}
          className={styles.floatingButton}
          onClick={() => {
            setIsOpen(true);
            window.setTimeout(() => textareaRef.current?.focus(), 80);
          }}
        >
          <BrandMark className={styles.launcherMark} />
          <span className={styles.launcherLabel}>Assistant IA</span>
        </button>
      )}

      {isOpen && (
        <div
          className={styles.chatWidget}
          role="dialog"
          aria-labelledby="chat-title"
          onKeyDown={(event) => {
            if (event.key === "Escape") closeChat();
          }}
        >
          <div className={styles.chatHeader}>
            <div>
              <h2 id="chat-title" className={styles.chatTitle}>Assistant SmartDex</h2>
              <p className={styles.chatSubtitle}>
                Décrivez votre projet, obtenez une estimation
              </p>
            </div>

            <div className={styles.headerActions}>
              <button
                type="button"
                onClick={resetConversation}
                className={styles.headerButton}
              >
                Recommencer
              </button>
              <button
                type="button"
                onClick={closeChat}
                className={styles.headerButton}
              >
                Fermer
              </button>
            </div>
          </div>

          <div className={styles.messagesContainer} role="log" aria-live="polite">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`${styles.messageRow} ${
                  message.role === "user"
                    ? styles.userMessageRow
                    : styles.assistantMessageRow
                }`}
              >
                <div
                  className={`${styles.messageBubble} ${
                    message.role === "user"
                      ? styles.userBubble
                      : styles.assistantBubble
                  }`}
                >
                  {message.content}
                </div>
              </div>
            ))}

            {isLoading && (
              <div
                className={`${styles.messageRow} ${styles.assistantMessageRow}`}
              >
                <div
                  className={`${styles.messageBubble} ${styles.assistantBubble}`}
                >
                  <span className="visually-hidden">L’assistant rédige une réponse</span>
                  <div className={styles.typingIndicator} aria-hidden="true">
                    <span />
                    <span />
                    <span />
                  </div>
                </div>
              </div>
            )}

            {(isGeneratingDevis || devisError || devisResult) && (
              <div
                className={`${styles.messageRow} ${styles.assistantMessageRow}`}
              >
                <div
                  className={`${styles.messageBubble} ${styles.assistantBubble} ${styles.devisBubble}`}
                >
                  {isGeneratingDevis && (
                    <div className={styles.devisState}>
                      <strong>Génération du devis...</strong>
                    </div>
                  )}

                  {!isGeneratingDevis && devisError && (
                    <div className={styles.devisStateError}>{devisError}</div>
                  )}

                  {!isGeneratingDevis &&
                    devisResult?.status === "needs_clarification" && (
                      <div className={styles.devisResultCard}>
                        <strong>
                          Il nous manque quelques informations pour générer un
                          devis précis.
                        </strong>
                        {clarificationQuestions.length > 0 && (
                          <ul className={styles.devisList}>
                            {clarificationQuestions.map((question, index) => (
                              <li key={`${question}-${index}`}>{question}</li>
                            ))}
                          </ul>
                        )}
                      </div>
                    )}

                  {!isGeneratingDevis && devisResult?.status === "processed" && (
                    <div className={styles.devisResultCard}>
                      <strong>Devis généré</strong>

                      <div className={styles.devisSection}>
                        <span className={styles.devisLabel}>Estimation</span>
                        <p className={styles.devisValue}>
                          {formatCurrency(
                            generatedEstimate?.range_min,
                            generatedEstimate?.currency || "MAD"
                          )}{" "}
                          —{" "}
                          {formatCurrency(
                            generatedEstimate?.range_max,
                            generatedEstimate?.currency || "MAD"
                          )}
                        </p>
                      </div>

                      {costDrivers.length > 0 && (
                        <div className={styles.devisSection}>
                          <span className={styles.devisLabel}>
                            Facteurs de coût
                          </span>
                          <ul className={styles.devisList}>
                            {costDrivers.map((driver, index) => (
                              <li key={`${driver?.label || driver}-${index}`}>
                                {typeof driver === "string"
                                  ? driver
                                  : driver?.label ||
                                    driver?.name ||
                                    driver?.description ||
                                    "Facteur"}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {generatedIncludedGroups.length > 0 && (
                        <div className={styles.devisSection}>
                          <span className={styles.devisLabel}>
                            Lots inclus
                          </span>
                          <ul className={styles.devisList}>
                            {generatedIncludedGroups.map((group, index) => (
                              <li
                                key={`group-${group?.key || group?.label || index}`}
                              >
                                {group?.label || group?.key || "Lot"}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {generatedLineItems.length > 0 && (
                        <div className={styles.devisSection}>
                          <span className={styles.devisLabel}>
                            Détail du devis
                          </span>
                          <ul className={styles.devisList}>
                            {generatedLineItems.map((item, index) => (
                              <li
                                key={`line-item-${item?.label || item?.name || index}`}
                              >
                                <span>{item?.label || item?.name || "Poste"}</span>
                                {(item?.price_min ||
                                  item?.price_max ||
                                  item?.amount) && (
                                  <span className={styles.inlinePrice}>
                                    {item?.amount
                                      ? formatCurrency(
                                          item.amount,
                                          generatedEstimate?.currency || "MAD"
                                        )
                                      : `${formatCurrency(
                                          item?.price_min,
                                          generatedEstimate?.currency || "MAD"
                                        )} — ${formatCurrency(
                                          item?.price_max,
                                          generatedEstimate?.currency || "MAD"
                                        )}`}
                                  </span>
                                )}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {generatedQuote?.recommendation && (
                        <div className={styles.devisSection}>
                          <span className={styles.devisLabel}>
                            Recommandation
                          </span>
                          <p className={styles.devisValue}>
                            {generatedQuote.recommendation}
                          </p>
                        </div>
                      )}

                      {devisPdfError && (
                        <div className={styles.devisStateError}>
                          {devisPdfError}
                        </div>
                      )}

                      {canDownloadPdf && (
                        <button
                          type="button"
                          onClick={handleDownloadDevisPdf}
                          disabled={isDownloadingDevisPdf}
                          className={styles.devisPdfLink}
                        >
                          {isDownloadingDevisPdf
                            ? "Préparation du PDF..."
                            : "Télécharger le devis PDF"}
                        </button>
                      )}
                    </div>
                  )}

                  {!isGeneratingDevis && devisResult?.status === "failed" && (
                    <div className={styles.devisStateError}>
                      Impossible de générer le devis pour le moment. Veuillez
                      réessayer.
                    </div>
                  )}
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          <form onSubmit={handleSubmit} className={styles.inputArea}>
            <textarea
              ref={textareaRef}
              value={input}
              onChange={handleInputChange}
              onKeyDown={handleKeyDown}
              placeholder="Décrivez votre besoin"
              aria-label="Votre message"
              className={styles.textarea}
              rows={1}
              maxLength={2000}
            />
            <button
              type="submit"
              className={styles.sendButton}
              disabled={isLoading || !input.trim()}
            >
              Envoyer
            </button>
          </form>

          <div className={styles.footer}>
            <button
              type="button"
              className={styles.quickAction}
              onClick={() => setInput("Je veux un site web pour mon activité")}
            >
              Site web
            </button>
            <button
              type="button"
              className={styles.quickAction}
              onClick={() => setInput("J’ai besoin d’une solution SaaS")}
            >
              SaaS
            </button>
            <button
              type="button"
              className={styles.quickAction}
              onClick={() => setInput("Je veux automatiser mon activité")}
            >
              Automatisation
            </button>
            <button
              type="button"
              className={`${styles.quickAction} ${styles.generateDevisButton}`}
              onClick={handleGenerateDevis}
              disabled={isGeneratingDevis || isLoading || userMessages.length === 0}
            >
              {isGeneratingDevis
                ? "Génération de l’estimation..."
                : "Obtenir une estimation instantanée"}
            </button>
          </div>
        </div>
      )}
    </>
  );
}
