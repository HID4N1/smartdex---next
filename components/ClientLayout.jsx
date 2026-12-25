'use client'

import { useEffect, useState } from 'react'
import dynamic from 'next/dynamic'
import { usePathname } from 'next/navigation'
import Header from './layout/Header'
import Footer from './layout/Footer'
import CookieConsent from './CookieConsent'

const ChatWidget = dynamic(() => import('./chatbot/ChatWidget'), {
  ssr: false,
})

function BackToTop() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => setIsVisible(window.scrollY > window.innerHeight * 1.5)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  if (!isVisible) return null

  return (
    <button
      type="button"
      className="back-to-top"
      onClick={() => window.scrollTo({ top: 0 })}
      aria-label="Revenir en haut de la page"
    >
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <path d="M8 14V2M2.5 7.5 8 2l5.5 5.5" />
      </svg>
    </button>
  )
}

export default function ClientLayout({ children }) {
  const pathname = usePathname()

  if (pathname === '/business-card') {
    return (
      <>
        <a href="#main-content" className="skip-link">Aller au contenu</a>
        <main id="main-content">{children}</main>
      </>
    )
  }

  return (
    <>
      <a href="#main-content" className="skip-link">Aller au contenu</a>
      <Header />
      <main id="main-content" tabIndex={-1}>{children}</main>
      <Footer />
      <BackToTop />
      <ChatWidget />
      <CookieConsent />
    </>
  )
}
