"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import styles from "./DevisForm.module.css";
import DevisResult from "./DevisResult";
import { submitDevisRequest } from "../../services/devis";
import { PRIVACY_NOTICE_VERSION, PRIVACY_POLICY_ROUTE } from "../../lib/privacy";

const initialForm = {
  full_name: "",
  email: "",
  phone: "",
  company_name: "",
  business_sector: "",
  project_type: "website",
  project_goal: "",
  target_users: "",
  features: [],
  budget_range: "",
  deadline: "",
  privacyAcknowledged: false,
  // needs_admin_panel: false,
  // needs_authentication: false,
  // needs_payment: false,
  // needs_multilingual: false,
  notes: "",
};

const featureLabels = {
  contact_form: "contact form",
  admin_dashboard: "admin dashboard",
  authentication: "authentication",
  payment: "payment",
  booking: "booking",
  blog: "blog",
  chatbot: "chatbot",
  analytics: "analytics",
  notifications: "notifications",
  multilingual: "multilingual",
  api_integration: "API integration",
};

const projectTypeLabels = {
  website: "website",
  webapp: "webapp",
  saas: "saas",
  mobile_app: "mobile app",
  ecommerce: "ecommerce",
  automation: "automation",
  ai_system: "AI system",
  dashboard: "dashboard",
  api_integration: "API integration",
};

const projectTypes = [
  { value: "website", label: "Site web" },
  { value: "webapp", label: "Application web" },
  { value: "saas", label: "SaaS" },
  { value: "mobile_app", label: "Application mobile" },
  { value: "ecommerce", label: "E-commerce" },
  { value: "automation", label: "Automatisation" },
  { value: "ai_system", label: "Système IA" },
  { value: "dashboard", label: "Tableau de bord" },
  { value: "api_integration", label: "Intégration API" },
];

const budgets = [
  { value: "<10000", label: "Moins de 10 000 MAD" },
  { value: "10000-20000", label: "10 000 - 20 000 MAD" },
  { value: "20000-50000", label: "20 000 - 50 000 MAD" },
  { value: "50000-100000", label: "50 000 - 100 000 MAD" },
  { value: ">100000", label: "Plus de 100 000 MAD" },
];

const deadlines = [
  { value: "1_week", label: "1 semaine" },
  ...[2, 3, 4, 6, 8, 10, 12, 16, 20, 24].map((weeks) => ({
    value: `${weeks}_weeks`,
    label: `${weeks} semaines`,
  })),
  { value: "urgent", label: "Urgent" },
  { value: "flexible", label: "Flexible" },
];

const getLabel = (options, value) =>
  options.find((option) => option.value === value)?.label;

export default function DevisForm() {
  const [formData, setFormData] = useState(initialForm);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [fieldErrors, setFieldErrors] = useState({});
  const [result, setResult] = useState(null);
  const isSubmittingRef = useRef(false);
  const formRef = useRef(null);
  const resultRef = useRef(null);

  useEffect(() => {
    if (result) resultRef.current?.focus();
  }, [result]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
    setFieldErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const handleFeatureToggle = (feature) => {
    setFormData((prev) => {
      const exists = prev.features.includes(feature);

      return {
        ...prev,
        features: exists
          ? prev.features.filter((item) => item !== feature)
          : [...prev.features, feature],
      };
    });
  };

  const validateForm = () => {
    const nextErrors = {};

    if (!formData.full_name.trim()) {
      nextErrors.full_name = "Nom complet requis.";
    }

    if (!/.+@.+\..+/.test(formData.email)) {
      nextErrors.email = "Email invalide.";
    }

    if (!formData.project_goal.trim()) {
      nextErrors.project_goal = "Objectif du projet requis.";
    }

    if (!formData.privacyAcknowledged) {
      nextErrors.privacyAcknowledged =
        "Veuillez prendre connaissance de la Politique de confidentialité avant de continuer.";
    }

    return nextErrors;
  };

  const buildPayload = () => {
    const projectGoal = formData.project_goal?.trim();
    const projectType =
      projectTypeLabels[formData.project_type] || formData.project_type;
    const selectedFeatures = formData.features.map(
      (feature) => featureLabels[feature] || feature
    );
    const descriptionParts = [
      `Project type: ${projectType}.`,
      projectGoal,
      selectedFeatures.length
        ? `Requested features: ${selectedFeatures.join(", ")}.`
        : "",
      formData.budget_range ? `Budget range: ${formData.budget_range}.` : "",
      formData.deadline ? `Timeline: ${formData.deadline}.` : "",
      formData.business_sector?.trim()
        ? `Business sector: ${formData.business_sector.trim()}.`
        : "",
      formData.target_users?.trim()
        ? `Target users: ${formData.target_users.trim()}.`
        : "",
      formData.notes?.trim() ? `Additional notes: ${formData.notes.trim()}.` : "",
    ].filter(Boolean);

    const payload = {
      client_name: formData.full_name?.trim(),
      client_email: formData.email?.trim(),
      client_phone: formData.phone?.trim(),
      project_type: formData.project_type?.trim(),
      description: descriptionParts.join("\n"),
      budget_range: formData.budget_range?.trim(),
      timeline: formData.deadline?.trim(),
      preferred_language: "fr",
      privacy_notice_version: PRIVACY_NOTICE_VERSION,
      marketing_consent: false,
    };
  
    if (formData.features?.length) {
      payload.features = formData.features;
    }
  
    const extraHints = {};
  
    if (formData.company_name?.trim()) {
      extraHints.company_name = formData.company_name.trim();
    }
  
    if (formData.business_sector?.trim()) {
      extraHints.business_sector = formData.business_sector.trim();
    }
  
    if (formData.target_users?.trim()) {
      extraHints.target_users = formData.target_users.trim();
    }
  
    if (formData.notes?.trim()) {
      extraHints.notes = formData.notes.trim();
    }
  
    if (Object.keys(extraHints).length > 0) {
      payload.extra_hints = extraHints;
    }
  
    return Object.fromEntries(
      Object.entries(payload).filter(
        ([, value]) => value !== "" && value !== null && value !== undefined
      )
    );
  };

  const submitDevis = async (e) => {
    e.preventDefault();
    if (isSubmittingRef.current) return;

    setError("");
    const validationErrors = validateForm();
    setFieldErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      requestAnimationFrame(() =>
        formRef.current?.querySelector('[aria-invalid="true"]')?.focus()
      );
      return;
    }

    isSubmittingRef.current = true;
    setIsSubmitting(true);
    setError("");
    setResult(null);

    try {
      const payload = buildPayload();
      const devisResult = await submitDevisRequest(payload);

      setFieldErrors({});
      setResult(devisResult);
    } catch (err) {
      console.error("Devis submission error status:", err?.status || "unknown");
      setError(
        err.message ||
          "Une erreur est survenue lors de la génération du devis."
      );
    } finally {
      isSubmittingRef.current = false;
      setIsSubmitting(false);
    }
  };

  const featureGroups = [
    {
      title: "Fonctionnalités principales",
      options: [
        { value: "contact_form", label: "Formulaire de contact" },
        { value: "booking", label: "Réservation" },
        { value: "blog", label: "Blog" },
        { value: "chatbot", label: "Chatbot IA" },
        { value: "analytics", label: "Analytics" },
        { value: "notifications", label: "Notifications" },
      ],
    },
    {
      title: "Options complémentaires",
      options: [
        { value: "admin_dashboard", label: "Espace d’administration" },
        { value: "authentication", label: "Connexion utilisateurs" },
        { value: "payment", label: "Paiement en ligne" },
        { value: "multilingual", label: "Version multilingue" },
        { value: "api_integration", label: "Intégration API" },
      ],
    },
  ];

  const textField = ({ name, label, required, ...props }) => (
    <div className="sd-field">
      <label htmlFor={`devis-${name}`}>
        {label} {required && <span className={styles.required}>(requis)</span>}
      </label>
      <input
        id={`devis-${name}`}
        className="sd-control"
        type="text"
        name={name}
        value={formData[name]}
        onChange={handleChange}
        aria-invalid={!!fieldErrors[name]}
        aria-describedby={fieldErrors[name] ? `devis-${name}-error` : undefined}
        {...props}
      />
      {fieldErrors[name] && (
        <span id={`devis-${name}-error`} className="sd-error">{fieldErrors[name]}</span>
      )}
    </div>
  );

  const selectField = ({ name, label, placeholder, options }) => (
    <div className="sd-field">
      <label htmlFor={`devis-${name}`}>{label}</label>
      <select
        id={`devis-${name}`}
        className="sd-control"
        name={name}
        value={formData[name]}
        onChange={handleChange}
      >
        <option value="">{placeholder}</option>
        {options.map(({ value, label: optionLabel }) => (
          <option key={value} value={value}>{optionLabel}</option>
        ))}
      </select>
    </div>
  );

  const selectedFeatureLabels = featureGroups
    .flatMap((group) => group.options)
    .filter(({ value }) => formData.features.includes(value))
    .map(({ label }) => label);

  const summary = [
    { label: "Projet", value: getLabel(projectTypes, formData.project_type) },
    { label: "Budget", value: getLabel(budgets, formData.budget_range) },
    { label: "Délai", value: getLabel(deadlines, formData.deadline) },
  ];

  return (
    <section className={styles.wrapper}>
      <div className="container">
        <div className={styles.header}>
          <h1>Demandez un devis pour votre projet digital</h1>
          <p>
            Décrivez votre besoin et obtenez une estimation structurée pour votre
            projet digital.
          </p>
        </div>

        {!result && (
          <div className={styles.layout}>
            <form ref={formRef} className={styles.form} onSubmit={submitDevis} noValidate>
              <fieldset className={styles.group}>
                <legend>Votre projet</legend>

                <div role="radiogroup" aria-labelledby="devis-type-label">
                  <span id="devis-type-label" className="sd-label">Type de projet</span>
                  <div className={styles.choices}>
                    {projectTypes.map(({ value, label }) => (
                      <label key={value} className={styles.choice}>
                        <input
                          type="radio"
                          name="project_type"
                          value={value}
                          checked={formData.project_type === value}
                          onChange={handleChange}
                        />
                        <span>{label}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div className="sd-field">
                  <label htmlFor="devis-project_goal">
                    Objectif du projet <span className={styles.required}>(requis)</span>
                  </label>
                  <textarea
                    id="devis-project_goal"
                    className="sd-control"
                    name="project_goal"
                    value={formData.project_goal}
                    onChange={handleChange}
                    rows={4}
                    placeholder="Expliquez ce que vous voulez construire et le problème à résoudre"
                    aria-invalid={!!fieldErrors.project_goal}
                    aria-describedby={fieldErrors.project_goal ? "devis-project_goal-error" : undefined}
                  />
                  {fieldErrors.project_goal && (
                    <span id="devis-project_goal-error" className="sd-error">
                      {fieldErrors.project_goal}
                    </span>
                  )}
                </div>

                <div className="sd-field">
                  <label htmlFor="devis-target_users">Utilisateurs cibles</label>
                  <textarea
                    id="devis-target_users"
                    className="sd-control"
                    name="target_users"
                    value={formData.target_users}
                    onChange={handleChange}
                    rows={2}
                    placeholder="Clients, équipe commerciale, agents terrain"
                  />
                </div>
              </fieldset>

              <fieldset className={styles.group}>
                <legend>Le périmètre</legend>

                {featureGroups.map((group, index) => (
                  <div key={group.title} role="group" aria-labelledby={`devis-features-${index}`}>
                    <span id={`devis-features-${index}`} className="sd-label">{group.title}</span>
                    <div className={styles.choices}>
                      {group.options.map(({ value, label }) => (
                        <label key={value} className={styles.choice}>
                          <input
                            type="checkbox"
                            checked={formData.features.includes(value)}
                            onChange={() => handleFeatureToggle(value)}
                          />
                          <span>{label}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                ))}

                <div className={styles.grid}>
                  {selectField({ name: "budget_range", label: "Budget estimé", placeholder: "Sélectionner un budget", options: budgets })}
                  {selectField({ name: "deadline", label: "Délai souhaité", placeholder: "Sélectionner un délai", options: deadlines })}
                </div>

                <div className="sd-field">
                  <label htmlFor="devis-notes">Notes complémentaires</label>
                  <textarea
                    id="devis-notes"
                    className="sd-control"
                    name="notes"
                    value={formData.notes}
                    onChange={handleChange}
                    rows={3}
                    placeholder="Outils existants, contraintes, références"
                  />
                </div>
              </fieldset>

              <fieldset className={styles.group}>
                <legend>Vos coordonnées</legend>
                <div className={styles.grid}>
                  {textField({ name: "full_name", label: "Nom complet", required: true, autoComplete: "name" })}
                  {textField({ name: "email", label: "Email", required: true, type: "email", autoComplete: "email" })}
                  {textField({ name: "phone", label: "Téléphone", type: "tel", autoComplete: "tel" })}
                  {textField({ name: "company_name", label: "Entreprise", autoComplete: "organization" })}
                  {textField({ name: "business_sector", label: "Secteur d’activité" })}
                </div>

                <div className="sd-check">
                  <input
                    id="devis-privacy-acknowledgement"
                    type="checkbox"
                    name="privacyAcknowledged"
                    checked={formData.privacyAcknowledged}
                    onChange={handleChange}
                    aria-invalid={!!fieldErrors.privacyAcknowledged}
                    aria-describedby={
                      fieldErrors.privacyAcknowledged ? "devis-privacy-error" : undefined
                    }
                  />
                  <label htmlFor="devis-privacy-acknowledgement">
                    J&apos;ai lu et pris connaissance de la{" "}
                    <Link href={PRIVACY_POLICY_ROUTE} target="_blank" rel="noopener noreferrer">
                      Politique de confidentialité
                    </Link>{" "}
                    de SMARTDEX.
                  </label>
                  {fieldErrors.privacyAcknowledged && (
                    <span id="devis-privacy-error" className="sd-error">
                      {fieldErrors.privacyAcknowledged}
                    </span>
                  )}
                </div>
              </fieldset>

              {error && <p className={styles.error} role="alert">{error}</p>}

              <button type="submit" className={`btn btn-primary ${styles.submit}`} disabled={isSubmitting}>
                {isSubmitting && <span className="spinner" aria-hidden="true" />}
                {isSubmitting ? "Génération en cours..." : "Générer le devis"}
              </button>
            </form>

            <aside className={styles.summary} aria-labelledby="devis-summary-title">
              <h2 id="devis-summary-title">Votre demande</h2>
              <dl>
                {summary.map(({ label, value }) => (
                  <div key={label}>
                    <dt>{label}</dt>
                    <dd className={value ? undefined : styles.empty}>{value || "À préciser"}</dd>
                  </div>
                ))}
                <div>
                  <dt>Fonctions</dt>
                  <dd className={selectedFeatureLabels.length ? undefined : styles.empty}>
                    {selectedFeatureLabels.length ? selectedFeatureLabels.join(", ") : "À préciser"}
                  </dd>
                </div>
              </dl>
              <p>Le devis est gratuit et sans engagement. Vous pourrez le télécharger en PDF.</p>
            </aside>
          </div>
        )}

        {result && (
          <div ref={resultRef} tabIndex={-1} className={styles.result}>
            <DevisResult
              result={result}
              onReset={() => {
                setResult(null);
                setFormData(initialForm);
                setFieldErrors({});
              }}
            />
          </div>
        )}
      </div>
    </section>
  );
}
