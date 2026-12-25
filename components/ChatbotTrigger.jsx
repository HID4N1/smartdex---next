'use client'

/** Opens the site-wide assistant. `message` pre-fills the composer without sending it. */
export default function ChatbotTrigger({
  children = 'Parler à l’assistant IA',
  className = 'btn',
  message,
  onOpen,
}) {
  const openChatbot = () => {
    window.dispatchEvent(new CustomEvent('smartdex:open-chat', { detail: { message } }))
    onOpen?.()
  }

  return (
    <button type="button" className={className} onClick={openChatbot}>
      {children}
    </button>
  )
}
