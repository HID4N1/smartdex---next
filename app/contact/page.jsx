'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { getFaqs, getMapConfig, submitContactMessage } from '../../services'
import Faq from '../../components/ui/Faq'
import { contactDetails } from '../../data/navigation'
import { PRIVACY_NOTICE_VERSION, PRIVACY_POLICY_ROUTE } from '../../lib/privacy'
import './Contact.css'

export default function Contact() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    company: '',
    projectType: '',
    budget: '',
    subject: '',
    message: '',
    privacyAcknowledged: false,
  })
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState(null)
  const [submitError, setSubmitError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [messageLength, setMessageLength] = useState(0)
  const mapRef = useRef(null)
  const mapNodeRef = useRef(null)
  const formRef = useRef(null)

  const validate = (f) => {
    const next = {}
    if (!f.name.trim()) next.name = 'Nom requis.'
    const emailOk = /.+@.+\..+/.test(f.email)
    const freeDomains = /(gmail|yahoo|hotmail|outlook|live|icloud)\./i
    if (!emailOk) next.email = 'Email invalide.'
    else if (freeDomains.test(f.email)) next.email = 'Utilisez un email professionnel.'
    if (!f.subject.trim()) next.subject = 'Sujet requis.'
    if (!f.message.trim() || f.message.trim().length < 20) next.message = 'Message trop court (minimum 20 caractères).'
    if (!f.privacyAcknowledged) {
      next.privacyAcknowledged = 'Veuillez prendre connaissance de la Politique de confidentialité avant de continuer.'
    }
    return next
  }

  const onSubmit = async (e) => {
    e.preventDefault()
    if (isSubmitting) return

    const v = validate(form)
    setErrors(v)
    if (Object.keys(v).length) {
      requestAnimationFrame(() => formRef.current?.querySelector('[aria-invalid="true"]')?.focus())
      return
    }

    setIsSubmitting(true)
    setStatus(null)
    setSubmitError('')

    try {
      await submitContactMessage({
        name: form.name,
        email: form.email,
        company: form.company,
        project_type: form.projectType,
        budget: form.budget,
        subject: form.subject,
        message: form.message,
        privacy_notice_version: PRIVACY_NOTICE_VERSION,
        marketing_consent: false,
      })

      setStatus('success')
      setForm({
        name: '',
        email: '',
        company: '',
        projectType: '',
        budget: '',
        subject: '',
        message: '',
        privacyAcknowledged: false,
      })
      setMessageLength(0)
    } catch (error) {
      setSubmitError(error?.message || 'Veuillez vérifier les informations saisies ou réessayer dans un instant.')
      setStatus('error')
    } finally {
      setIsSubmitting(false)
    }
  }

  useEffect(() => {
    const ensureLeaflet = async () => {
      if (typeof window === 'undefined') return
      const hasL = !!window.L
      if (!hasL) {
        await new Promise((res) => {
          const link = document.createElement('link')
          link.rel = 'stylesheet'
          link.href = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css'
          link.onload = res
          document.head.appendChild(link)
        })
        await new Promise((res) => {
          const s = document.createElement('script')
          s.src = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js'
          s.onload = res
          document.body.appendChild(s)
        })
      }
      const L = window.L
      if (mapRef.current || !L) return
      const el = mapNodeRef.current
      if (!el) return
      const { center, zoom, popup } = getMapConfig()
      const map = L.map(el, { zoomControl: false }).setView(center, zoom)
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', { attribution: '© OpenStreetMap' }).addTo(map)
      const icon = L.divIcon({
        className: 'sd-map-marker',
        html: '<div class="marker-core">S</div>',
        iconSize: [28, 28],
        iconAnchor: [14, 14],
      })
      L.marker(center, { icon }).addTo(map).bindPopup(popup)
      mapRef.current = map
    }

    // The map library and tiles load only when the visitor gets close to the map.
    const node = mapNodeRef.current
    if (!node) return undefined
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      observer.disconnect()
      ensureLeaflet()
    }, { rootMargin: '400px' })
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  const setField = (k, v) => {
    setForm((prev) => ({ ...prev, [k]: v }))
    setErrors((prev) => ({ ...prev, [k]: undefined }))
    if (k === 'message') setMessageLength(v.length)
  }

  const faqs = getFaqs()

  return (
    <div className="contact-page">
      <section className="contact-main" aria-labelledby="contact-title">
        <div className="container contact-grid">
          <div className="contact-intro">
            <h1 id="contact-title">Vous avez un projet ?</h1>
            <p className="contact-lead">
              Discutons ensemble de vos besoins. Notre équipe analyse votre contexte, vos objectifs et les prochaines étapes utiles pour transformer votre idée en solution digitale.
            </p>
            <dl className="contact-methods">
              <div>
                <dt>Email</dt>
                <dd><a href={`mailto:${contactDetails.email}`}>{contactDetails.email}</a></dd>
              </div>
              <div>
                <dt>Téléphone</dt>
                {contactDetails.phones.map(({ href, label }) => (
                  <dd key={href}><a href={href}>{label}</a></dd>
                ))}
              </div>
              <div>
                <dt>Horaires</dt>
                <dd>Du lundi au vendredi, de 9h à 18h</dd>
              </div>
            </dl>
            <p className="contact-promise">Réponse généralement sous 24h. La première consultation est gratuite.</p>
          </div>

          <form id="contact-form" ref={formRef} className="contact-form" onSubmit={onSubmit} noValidate aria-label="Formulaire de contact">
            <div className="form-row">
              <div className="sd-field">
                <label htmlFor="contact-name">Nom complet <span className="contact-required">(requis)</span></label>
                <input
                  id="contact-name"
                  type="text"
                  className="sd-control"
                  value={form.name}
                  onChange={(e) => setField('name', e.target.value)}
                  autoComplete="name"
                  aria-invalid={!!errors.name}
                  aria-describedby={errors.name ? 'contact-name-error' : undefined}
                  disabled={isSubmitting}
                />
                {errors.name && <span id="contact-name-error" className="sd-error">{errors.name}</span>}
              </div>

              <div className="sd-field">
                <label htmlFor="contact-email">Email professionnel <span className="contact-required">(requis)</span></label>
                <input
                  id="contact-email"
                  type="email"
                  className="sd-control"
                  value={form.email}
                  onChange={(e) => setField('email', e.target.value)}
                  placeholder="vous@entreprise.ma"
                  autoComplete="email"
                  aria-invalid={!!errors.email}
                  aria-describedby={errors.email ? 'contact-email-error' : undefined}
                  disabled={isSubmitting}
                />
                {errors.email && <span id="contact-email-error" className="sd-error">{errors.email}</span>}
              </div>
            </div>

            <div className="form-row">
              <div className="sd-field">
                <label htmlFor="contact-company">Entreprise</label>
                <input
                  id="contact-company"
                  type="text"
                  className="sd-control"
                  value={form.company}
                  onChange={(e) => setField('company', e.target.value)}
                  autoComplete="organization"
                  disabled={isSubmitting}
                />
              </div>

              <div className="sd-field">
                <label htmlFor="contact-project-type">Type de projet</label>
                <select id="contact-project-type" className="sd-control" value={form.projectType} onChange={(e) => setField('projectType', e.target.value)} disabled={isSubmitting}>
                  <option value="">Sélectionnez un type</option>
                  <option value="web">Développement Web</option>
                  <option value="mobile">Application Mobile</option>
                  <option value="saas">Plateforme SaaS</option>
                  <option value="ecommerce">E-commerce</option>
                  <option value="integration">Intégration & API</option>
                  <option value="other">Autre</option>
                </select>
              </div>
            </div>

            <div className="form-row">
              <div className="sd-field">
                <label htmlFor="contact-budget">Budget estimé</label>
                <select id="contact-budget" className="sd-control" value={form.budget} onChange={(e) => setField('budget', e.target.value)} disabled={isSubmitting}>
                  <option value="">Sélectionnez une fourchette</option>
                  <option value="<5k">Moins de 5 000 MAD</option>
                  <option value="5k-15k">5 000 MAD - 15 000 MAD</option>
                  <option value="15k-50k">15 000 MAD - 50 000 MAD</option>
                  <option value="50k+">Plus de 50 000 MAD</option>
                  <option value="discuss">À discuter</option>
                </select>
              </div>

              <div className="sd-field">
                <label htmlFor="contact-subject">Sujet <span className="contact-required">(requis)</span></label>
                <input
                  id="contact-subject"
                  type="text"
                  className="sd-control"
                  value={form.subject}
                  onChange={(e) => setField('subject', e.target.value)}
                  aria-invalid={!!errors.subject}
                  aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                  disabled={isSubmitting}
                />
                {errors.subject && <span id="contact-subject-error" className="sd-error">{errors.subject}</span>}
              </div>
            </div>

            <div className="sd-field">
              <label htmlFor="contact-message">Message détaillé <span className="contact-required">(requis)</span></label>
              <textarea
                id="contact-message"
                rows={6}
                className="sd-control"
                value={form.message}
                onChange={(e) => setField('message', e.target.value)}
                placeholder="Votre activité, le problème à résoudre, les délais souhaités"
                aria-invalid={!!errors.message}
                aria-describedby={errors.message ? 'contact-message-error contact-message-counter' : 'contact-message-counter'}
                maxLength={500}
                disabled={isSubmitting}
              />
              {errors.message && <span id="contact-message-error" className="sd-error">{errors.message}</span>}
              <span id="contact-message-counter" className="sd-hint">
                {messageLength < 20 ? `Encore ${20 - messageLength} caractères minimum` : `${messageLength} sur 500 caractères`}
              </span>
            </div>

            <div className="form-actions">
              <div className="sd-check">
                <input
                  id="contact-privacy-acknowledgement"
                  type="checkbox"
                  checked={form.privacyAcknowledged}
                  onChange={(e) => setField('privacyAcknowledged', e.target.checked)}
                  aria-invalid={!!errors.privacyAcknowledged}
                  aria-describedby={errors.privacyAcknowledged ? 'contact-privacy-error' : undefined}
                  disabled={isSubmitting}
                />
                <label htmlFor="contact-privacy-acknowledgement">
                  J&apos;ai lu et pris connaissance de la{' '}
                  <Link href={PRIVACY_POLICY_ROUTE} target="_blank" rel="noopener noreferrer">
                    Politique de confidentialité
                  </Link>{' '}
                  de SMARTDEX.
                </label>
                {errors.privacyAcknowledged && (
                  <span id="contact-privacy-error" className="sd-error">
                    {errors.privacyAcknowledged}
                  </span>
                )}
              </div>
              <button className="btn btn-primary" type="submit" disabled={isSubmitting}>
                {isSubmitting ? (
                  <><span className="spinner" /><span>Envoi en cours...</span></>
                ) : (
                  'Envoyer ma demande'
                )}
              </button>
              {status === 'success' && (
                <div className="form-status success" role="status" aria-live="polite">
                  <strong>Merci, votre demande a bien été envoyée.</strong>
                  <p>Notre équipe vous répondra dans les meilleurs délais.</p>
                </div>
              )}
              {status === 'error' && (
                <div className="form-status error" role="alert" aria-live="assertive">
                  <strong>Impossible d&apos;envoyer votre demande.</strong>
                  <p>{submitError}</p>
                </div>
              )}
            </div>
          </form>
        </div>
      </section>

      <section className="section section--light" aria-labelledby="faq-title">
        <div className="container split">
          <h2 id="faq-title" className="section-title">Questions fréquentes</h2>
          <Faq items={faqs} />
        </div>
      </section>

      <section className="section" aria-labelledby="location-title">
        <div className="container split contact-location">
          <div>
            <h2 id="location-title" className="section-title">Nous trouver à Casablanca</h2>
            <p className="section-desc">
              Visitez notre bureau à Casablanca ou contactez-nous par email pour organiser une consultation autour de votre projet digital.
            </p>
          </div>
          <div id="contact-map" ref={mapNodeRef} className="contact-map" role="region" aria-label="Carte du bureau SmartDex à Casablanca" />
        </div>
      </section>
    </div>
  )
}
