import Link from 'next/link'
import ChatbotTrigger from '../components/ChatbotTrigger'
import ProjectCard from '../components/ProjectCard'
import SectorTabs from '../components/SectorTabs'
import HeroLogo from '../components/hero/HeroLogo'
import ClosingCta from '../components/ui/ClosingCta'
import PageHero from '../components/ui/PageHero'
import { getPartners, getProjects } from '../services'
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

const featuredProjectIds = ['casamyway', 'sjm-pilote-mdjs', 'sareine-craft', 'quattro-plus']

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

const assistantPrompts = [
  'Je veux automatiser les réponses à mes clients sur WhatsApp',
  'J’ai besoin d’un outil pour suivre mes équipes terrain',
  'Combien coûterait un site web pour mon activité ?',
]

export default function Home() {
  const projects = getProjects()
  const featuredProjects = featuredProjectIds
    .map((id) => projects.find((project) => project.id === id))
    .filter(Boolean)

  return (
    <div className="home-page">
      <PageHero
        title="Applications métier et IA pour les entreprises au Maroc"
        lead="SmartDex conçoit des plateformes SaaS, des applications métier et des assistants IA pour les entreprises au Maroc. Nous partons de vos processus pour créer des outils que vos équipes peuvent utiliser au quotidien."
        media={<HeroLogo />}
      >
        <div className="actions">
          <Link href="/contact" className="btn btn-primary">Réserver une consultation</Link>
          <Link href="/projects" className="btn">Voir nos réalisations</Link>
        </div>
      </PageHero>

      <section className="home-clients section--light" aria-labelledby="home-clients-title">
        <div className="container home-clients-inner">
          <h2 id="home-clients-title">Ils nous confient leurs projets</h2>
          <ul>
            {getPartners().map((partner) => <li key={partner}>{partner}</li>)}
          </ul>
        </div>
      </section>

      <section className="section section--light" id="projets">
        <div className="container">
          <div className="home-heading">
            <div>
              <h2 className="section-title">Des solutions déjà utilisées sur le terrain</h2>
              <p className="section-desc">
                Avant de parler services, voici des systèmes concrets conçus pour résoudre des problèmes opérationnels.
              </p>
            </div>
            <Link href="/projects" className="btn">Voir toutes les réalisations</Link>
          </div>
          <div className="project-grid home-projects">
            {featuredProjects.map((project) => (
              <ProjectCard
                project={project}
                title={projectLabels[project.id]}
                headingLevel="h3"
                key={project.id}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container split">
          <div className="split-aside">
            <h2 className="section-title">Les défis que nous résolvons</h2>
            <p className="section-desc">
              SmartDex part de vos blocages business pour créer des systèmes qui rendent l&apos;exécution plus simple, plus rapide et plus mesurable.
            </p>
          </div>
          <div className="rows">
            {problems.map((problem) => (
              <article className="row" key={problem.title}>
                <h3>{problem.title}</h3>
                <p>{problem.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--light" id="services">
        <div className="container">
          <h2 className="section-title">Comment SmartDex crée de la valeur</h2>
          <p className="section-desc">
            Quatre piliers pour passer d&apos;une idée ou d&apos;un processus manuel à une solution digitale utilisée au quotidien.
          </p>
          <div className="pillars">
            {valuePillars.map((pillar) => (
              <article className="pillar" key={pillar.title}>
                <h3>{pillar.title}</h3>
                <p className="pillar-benefit">{pillar.benefit}</p>
                <div className="pillar-case">
                  <h4>Cas d&apos;usage</h4>
                  <p>{pillar.useCase}</p>
                  {pillar.href && <Link className="text-link" href={pillar.href}>{pillar.linkLabel}</Link>}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--cyan">
        <div className="container">
          <h2 className="section-title">Nos secteurs d&apos;intervention</h2>
          <SectorTabs sectors={industries} />
        </div>
      </section>

      <section className="section section--surface">
        <div className="container split">
          <div>
            <h2 className="section-title">Découvrez comment l&apos;IA peut transformer votre activité</h2>
            <p className="section-desc">
              Testez des cas concrets: qualification de leads, réponses client, estimation de projet, automatisation WhatsApp et recommandations adaptées à votre secteur.
            </p>
            <ul className="home-ai-benefits">
              <li>Réponses instantanées aux questions fréquentes</li>
              <li>Préqualification des prospects avant échange commercial</li>
              <li>Orientation vers les bons services, équipes ou workflows</li>
            </ul>
          </div>
          <div className="home-prompts">
            <h3>Commencez par une question</h3>
            {assistantPrompts.map((prompt) => (
              <ChatbotTrigger className="home-prompt" message={prompt} key={prompt}>{prompt}</ChatbotTrigger>
            ))}
            <ChatbotTrigger className="btn btn-primary">Parler à l’assistant IA</ChatbotTrigger>
          </div>
        </div>
      </section>

      <ClosingCta
        title="Prêt à accélérer votre transformation digitale ?"
        text="Discutons de vos opérations, de vos objectifs et des automatisations qui peuvent créer le plus d’impact rapidement."
        primary={{ href: '/contact', label: 'Réserver un appel' }}
        secondary={{ href: 'tel:+212707458386', label: 'Appeler SmartDex' }}
      />
    </div>
  )
}
