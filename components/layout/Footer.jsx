'use client'

import Link from 'next/link'
import Image from 'next/image'
import ChatbotTrigger from '../ChatbotTrigger'
import { COOKIE_CONSENT_OPEN_EVENT } from '../../lib/cookieConsent'
import { PRIVACY_POLICY_ROUTE } from '../../lib/privacy'
import { contactDetails, mainLinks, serviceLinks } from '../../data/navigation'
import './Footer.css'

function openCookiePreferences() {
  window.dispatchEvent(new Event(COOKIE_CONSENT_OPEN_EVENT))
}

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <Link href="/" aria-label="SmartDex, accueil" className="footer-logo">
            <Image src="/images/logo-smartdex-wordmark.png" alt="" width={782} height={202} />
          </Link>
          <p>Solutions digitales innovantes pour les entreprises ambitieuses.</p>
          <address>
            <a href={`mailto:${contactDetails.email}`}>{contactDetails.email}</a>
            {contactDetails.phones.map(({ href, label }) => (
              <a href={href} key={href}>{label}</a>
            ))}
            <span>Casablanca, Maroc</span>
          </address>
        </div>

        <nav aria-labelledby="footer-services">
          <h2 id="footer-services">Services</h2>
          <ul>
            {serviceLinks.map(({ href, label }) => (
              <li key={href}><Link href={href}>{label}</Link></li>
            ))}
            <li><Link href="/services">Tous nos services</Link></li>
          </ul>
        </nav>

        <nav aria-labelledby="footer-company">
          <h2 id="footer-company">SmartDex</h2>
          <ul>
            {mainLinks.map(({ href, label }) => (
              <li key={href}><Link href={href}>{label}</Link></li>
            ))}
            <li><a href={contactDetails.linkedin}>LinkedIn</a></li>
          </ul>
        </nav>

        <nav aria-labelledby="footer-project">
          <h2 id="footer-project">Votre projet</h2>
          <ul>
            <li><Link href="/devis">Obtenir une estimation instantanée</Link></li>
            <li><ChatbotTrigger className="footer-button">Parler à l’assistant IA</ChatbotTrigger></li>
          </ul>
        </nav>
      </div>

      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} SmartDex. Tous droits réservés.</span>
        <ul>
          <li><Link href="/conditions-generales">Conditions générales d&apos;utilisation</Link></li>
          <li><Link href={PRIVACY_POLICY_ROUTE}>Politique de confidentialité</Link></li>
          <li><Link href="/politique-de-cookies">Politique de cookies</Link></li>
          <li>
            <button type="button" className="footer-button" onClick={openCookiePreferences}>
              Gérer les cookies
            </button>
          </li>
        </ul>
      </div>
    </footer>
  )
}
