'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import ChatbotTrigger from '../ChatbotTrigger'
import { mainLinks, serviceLinks } from '../../data/navigation'
import './Header.css'

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isServicesOpen, setIsServicesOpen] = useState(false)
  const pathname = usePathname()
  const headerRef = useRef(null)
  const servicesRef = useRef(null)
  const servicesButtonRef = useRef(null)
  const menuButtonRef = useRef(null)

  const closeAll = () => {
    setIsMenuOpen(false)
    setIsServicesOpen(false)
  }

  useEffect(() => {
    if (!isMenuOpen && !isServicesOpen) return undefined

    const onKeyDown = (event) => {
      if (event.key !== 'Escape') return
      if (isMenuOpen) menuButtonRef.current?.focus()
      else servicesButtonRef.current?.focus()
      setIsMenuOpen(false)
      setIsServicesOpen(false)
    }
    const onPointerDown = (event) => {
      if (!servicesRef.current?.contains(event.target)) setIsServicesOpen(false)
      if (!headerRef.current?.contains(event.target)) setIsMenuOpen(false)
    }

    document.addEventListener('keydown', onKeyDown)
    document.addEventListener('pointerdown', onPointerDown)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.removeEventListener('pointerdown', onPointerDown)
    }
  }, [isMenuOpen, isServicesOpen])

  useEffect(() => {
    document.documentElement.classList.toggle('menu-open', isMenuOpen)
    return () => document.documentElement.classList.remove('menu-open')
  }, [isMenuOpen])

  const isActive = (href) => pathname === href || pathname.startsWith(`${href}/`)
  const isServiceRoute = isActive('/services') || serviceLinks.some(({ href }) => isActive(href))

  return (
    <header className="sd-header" ref={headerRef}>
      <div className="container sd-nav">
        <Link href="/" className="sd-logo" onClick={closeAll} aria-label="SmartDex, accueil">
          <Image src="/images/logo-smartdex-wordmark.png" alt="" width={782} height={202} priority />
        </Link>

        <button
          type="button"
          ref={menuButtonRef}
          className="sd-menu-toggle"
          onClick={() => setIsMenuOpen((open) => !open)}
          aria-expanded={isMenuOpen}
          aria-controls="sd-menu"
        >
          {isMenuOpen ? 'Fermer' : 'Menu'}
        </button>

        <nav id="sd-menu" className={`sd-menu${isMenuOpen ? ' is-open' : ''}`} aria-label="Navigation principale">
          <div
            className="sd-services"
            ref={servicesRef}
            onBlur={(event) => {
              if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setIsServicesOpen(false)
            }}
          >
            <button
              type="button"
              ref={servicesButtonRef}
              className={`sd-link sd-services-toggle${isServiceRoute ? ' is-active' : ''}`}
              onClick={() => setIsServicesOpen((open) => !open)}
              aria-expanded={isServicesOpen}
              aria-controls="sd-services-panel"
            >
              Services
              <svg width="11" height="7" viewBox="0 0 12 8" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="m1 1 5 5 5-5" />
              </svg>
            </button>
            <div id="sd-services-panel" className={`sd-services-panel${isServicesOpen ? ' is-open' : ''}`}>
              {serviceLinks.map(({ href, label, desc }) => (
                <Link key={href} href={href} className="sd-service" aria-current={pathname === href ? 'page' : undefined} onClick={closeAll}>
                  <strong>{label}</strong>
                  <span>{desc}</span>
                </Link>
              ))}
              <Link href="/services" className="sd-service sd-service-all" aria-current={pathname === '/services' ? 'page' : undefined} onClick={closeAll}>
                <strong>Tous nos services</strong>
              </Link>
            </div>
          </div>

          {mainLinks.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className={`sd-link${isActive(href) ? ' is-active' : ''}`}
              aria-current={pathname === href ? 'page' : undefined}
              onClick={closeAll}
            >
              {label}
            </Link>
          ))}

          <ChatbotTrigger className="sd-link sd-link-assistant" onOpen={closeAll}>
            Parler à l’assistant IA
          </ChatbotTrigger>

          <Link href="/devis" className="btn btn-primary btn-small sd-nav-cta" onClick={closeAll}>
            Demander un devis
          </Link>
        </nav>
      </div>
    </header>
  )
}
