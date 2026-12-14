import Link from 'next/link'
import Image from 'next/image'
import ChatbotTrigger from '../components/ChatbotTrigger'
import { getProjects } from '../services'
import { createPageMetadata } from '../lib/seo'
import './Home.css'

export const metadata = createPageMetadata({
  path: '/',
  title: 'Agence Digitale Maroc | Développement Web, SaaS & IA',
  description: 'SmartDex conçoit des sites web, applications, ERP, SaaS et solutions IA sur mesure pour accompagner les entreprises au Maroc.',
  ogTitle: 'SmartDex — Agence Digitale Maroc',
  ogDescription: 'Développement web, SaaS, applications mobiles et solutions IA sur mesure pour entreprises au Maroc.',
  images: [
    {
      url: '/og-image.png',
      width: 1200,
      height: 630,
      alt: 'SmartDex — Agence Digitale Maroc',
    },
  ],
})

const IMAGE_MAP = {
  'gensales-erp': '/images/ERP-gensales.png',
  pilote: '/images/pilote.png',
  lmatch: '/images/lmatch.png',
  quattro: '/images/quattro.png',
  casamyway: '/images/casamyway.png',
}

const featuredProjectIds = ['gensales-operations-erp', 'casamyway', 'sjm-pilote-mdjs']

const projectLabels = {
  'sjm-pilote-mdjs': 'Match Pilot Pro',
}

const problems = [
  {
    title: 'Trop de tâches manuelles',
    text: 'Nous transformons les tâches répétitives en workflows fiables pour libérer vos équipes et réduire les erreurs.',
  },
  {
    title: 'Difficulté à suivre les opérations',
    text: 'Vos activités terrain, réservations, agents et statuts deviennent visibles depuis un espace centralisé.',
  },
  {
    title: 'Prospects non traités',
    text: 'SmartDex met en place des parcours de qualification et de relance pour éviter que les demandes restent sans suite.',
  },
  {
    title: 'Données dispersées',
    text: 'Nous connectons vos outils et regroupons les informations utiles dans des interfaces simples à exploiter.',
  },
  {
    title: 'Reporting lent',
    text: 'Les rapports manuels sont remplacés par des dashboards et exports qui reflètent l’activité en temps réel.',
  },
  {
    title: 'Manque de visibilité',
    text: 'Vos responsables suivent les performances, les blocages et les priorités avec des indicateurs clairs.',
  },
]

const valuePillars = [
  {
    title: 'IA & Assistants Intelligents',
    href: '/ai-chatbot-morocco',
    linkLabel: 'Découvrir les chatbots IA et WhatsApp',
    benefit: 'Répondre plus vite, qualifier les demandes et guider les clients sans surcharge opérationnelle.',
    useCase: 'Assistant IA connecté au site ou à WhatsApp pour capter les prospects et préparer un devis.',
  },
  {
    title: 'Automatisation Métier',
    benefit: 'Réduire les tâches répétitives et fiabiliser les processus internes.',
    useCase: 'Affectation automatique des agents, notifications, suivi des statuts et rapports quotidiens.',
  },
  {
    title: 'Plateformes SaaS',
    href: '/saas-development-morocco',
    linkLabel: 'Découvrir la création de plateformes SaaS',
    benefit: 'Centraliser les opérations, les utilisateurs, les accès et les données dans un outil sur mesure.',
    useCase: 'Portail de réservation, CRM métier, back-office admin ou application terrain.',
  },
  {
    title: 'Business Intelligence',
    href: '/developpement-erp-crm-maroc',
    linkLabel: 'Découvrir nos logiciels CRM et ERP',
    benefit: 'Transformer vos données en décisions rapides pour piloter la croissance.',
    useCase: 'Dashboard KPI, suivi commercial, performance agents et exports automatisés.',
  },
]

const industries = [
  {
    title: 'Immobilier',
    challenge: 'Trop de leads arrivent sans suivi clair entre agences, commerciaux et portails.',
    solution: 'CRM, qualification automatique, relances et tableaux de bord de conversion.',
  },
  {
    title: 'Éducation',
    challenge: 'Les inscriptions, demandes parents et suivis administratifs restent dispersés.',
    solution: 'Portails élèves, automatisation des admissions et reporting de gestion.',
  },
  {
    title: 'Santé',
    challenge: 'Les rendez-vous, confirmations et dossiers créent une forte charge administrative.',
    solution: 'Réservation en ligne, rappels automatisés et espace de suivi opérationnel.',
  },
  {
    title: 'PME',
    challenge: 'Les équipes travaillent avec des fichiers, messages et processus difficiles à scaler.',
    solution: 'Outils SaaS internes, automatisations métier et dashboards de pilotage.',
  },
  {
    title: 'Transport & Mobilité',
    challenge: 'La gestion terrain et les demandes usagers nécessitent coordination et visibilité.',
    solution: 'Plateformes de réservation, agents terrain, OCR et notifications WhatsApp.',
  },
]

export default function Home() {
  const projects = getProjects()
  const featuredProjects = featuredProjectIds
    .map((id) => projects.find((project) => project.id === id))
    .filter(Boolean)

  return (
    <div className="home-page">
      <section className="hero">
        <div className="container hero-shell">
          <div className="hero-content hero-enter">
            <h1 className="hero-title">
              Applications métier et IA pour les entreprises au Maroc
            </h1>
            <p className="hero-sub muted">
              SmartDex conçoit des plateformes SaaS, des applications métier et des assistants IA pour les entreprises au Maroc. Nous partons de vos processus pour créer des outils que vos équipes peuvent utiliser au quotidien.
            </p>
            <div className="hero-ctas">
              <Link href="/contact" className="btn btn-primary">Réserver une consultation</Link>
              <Link href="/projects" className="btn">Voir nos réalisations</Link>
            </div>
          </div>
          <Link className="hero-visual" href="/projects/gensales-operations-erp" aria-label="Découvrir le projet GenSales ERP">
            <Image src="/images/ERP-gensales.png" alt="Interface du projet GenSales ERP réalisé par SmartDex" fill priority sizes="(max-width: 900px) 100vw, 50vw" />
          </Link>
        </div>
      </section>

      <section className="field-projects-section" id="projets">
        <div className="container">
          <h2 className="section-title">Des solutions déjà utilisées sur le terrain</h2>
          <p className="section-desc muted">
            Avant de parler services, voici des systèmes concrets conçus pour résoudre des problèmes opérationnels réels.
          </p>
          <div className="field-projects-grid">
            {featuredProjects.map((project) => (
              <Link
                href={`/projects/${project.id}`}
                className="field-project-card"
                key={project.id}
              >
                <div className="field-project-media">
                  {IMAGE_MAP[project.imageKey] && (
                    <Image
                      src={IMAGE_MAP[project.imageKey]}
                      alt={projectLabels[project.id] || project.name}
                      fill
                      sizes="(max-width: 768px) 100vw, 380px"
                    />
                  )}
                  <span>{project.categoryLabel}</span>
                </div>
                <div className="field-project-content">
                  <h3>{projectLabels[project.id] || project.name}</h3>
                  <p>{project.description}</p>
                </div>
              </Link>
            ))}
          </div>
          <div className="section-action">
            <Link href="/projects" className="btn btn-primary">Voir toutes les réalisations</Link>
          </div>
        </div>
      </section>

      <section className="problems-section">
        <div className="container">
          <h2 className="section-title">Les défis que nous résolvons</h2>
          <p className="section-desc muted">
            SmartDex part de vos blocages business pour créer des systèmes qui rendent l&apos;exécution plus simple, plus rapide et plus mesurable.
          </p>
          <div className="problems-grid">
            {problems.map((problem) => (
              <article
                className="problem-card"
                key={problem.title}
              >
                <h3>{problem.title}</h3>
                <p className="muted">{problem.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="value-section" id="services">
        <div className="container">
          <h2 className="section-title">Comment SmartDex crée de la valeur</h2>
          <p className="section-desc muted">
            Quatre piliers pour passer d&apos;une idée ou d&apos;un processus manuel à une solution digitale utilisée au quotidien.
          </p>
          <div className="value-grid">
            {valuePillars.map((pillar) => (
              <article
                className="value-card-home"
                key={pillar.title}
              >
                <h3>{pillar.title}</h3>
                <p className="muted">{pillar.benefit}</p>
                <div className="use-case">
                  <strong>Cas d&apos;usage</strong>
                  <span>{pillar.useCase}</span>
                </div>
                {pillar.href && <Link className="value-card-link" href={pillar.href}>{pillar.linkLabel}</Link>}
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="industries-section">
        <div className="container">
          <h2 className="section-title">Nos secteurs d&apos;intervention</h2>
          <div className="industries-grid">
            {industries.map((industry) => (
              <article
                className="industry-card"
                key={industry.title}
              >
                <h3>{industry.title}</h3>
                <p><strong>Défi:</strong> {industry.challenge}</p>
                <p className="muted"><strong>Solution SmartDex:</strong> {industry.solution}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="chatbot-positioning-section">
        <div className="container chatbot-positioning-content">
          <div>
            <h2 className="section-title">Découvrez comment l&apos;IA peut transformer votre activité</h2>
            <p className="section-desc muted">
              Testez des cas concrets: qualification de leads, réponses client, estimation de projet, automatisation WhatsApp et recommandations adaptées à votre secteur.
            </p>
            <ul className="ai-benefits">
              <li>Réponses instantanées aux questions fréquentes</li>
              <li>Préqualification des prospects avant échange commercial</li>
              <li>Orientation vers les bons services, équipes ou workflows</li>
            </ul>
          </div>
          <ChatbotTrigger className="btn btn-primary">Parler à l’assistant IA</ChatbotTrigger>
        </div>
      </section>
      <section className="final-cta-section">
        <div className="container">
          <div className="final-cta">
            <div>
              <h2>Prêt à accélérer votre transformation digitale ?</h2>
              <p className="muted">
                Discutons de vos opérations, de vos objectifs et des automatisations qui peuvent créer le plus d&apos;impact rapidement.
              </p>
            </div>
            <div className="final-cta-actions">
              <Link href="/contact" className="btn btn-primary">Réserver un appel</Link>
              <a href="tel:+212707458386" className="btn">Appeler SmartDex</a>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
