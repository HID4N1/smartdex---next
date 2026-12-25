import Link from 'next/link'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import ProjectCard from '../../../components/ProjectCard'
import ClosingCta from '../../../components/ui/ClosingCta'
import { getProjectImage, getStatusLabel, getTypeLabel } from '../../../data/projectMedia'
import { getProjectById, getProjects } from '../../../services'
import { createPageMetadata } from '../../../lib/seo'
import './ProjectDetail.css'

export async function generateStaticParams() {
  const { projects } = await import('../../../data/projects')
  return projects.map((p) => ({ slug: p.id }))
}

export async function generateMetadata({ params }) {
  const { slug } = await params
  const p = getProjectById(slug)
  if (!p) {
    return {
      title: 'Projet introuvable | SmartDex',
    }
  }

  return createPageMetadata({
    path: `/projects/${slug}`,
    title: slug === 'lmatch-pro' ? 'Lmatch Pro — étude de cas SmartDex' : `${p.name} | SmartDex`,
    description: p.description || `Projet ${p.name} - ${p.client}`,
    ogTitle: `${p.name} — SmartDex`,
    ogDescription: p.description || `Projet ${p.name}`,
  })
}

export default async function ProjectDetailPage({ params }) {
  const { slug } = await params
  const p = getProjectById(slug)
  if (!p) notFound()

  const projectImage = getProjectImage(p)
  const projects = getProjects()
  const index = projects.findIndex(({ id }) => id === p.id)
  const nextProjects = [1, 2].map((offset) => projects[(index + offset) % projects.length])

  const facts = [
    { label: 'Client', value: p.client },
    { label: 'Type', value: getTypeLabel(p.type) },
    { label: 'Technologies', value: p.stack },
    { label: 'Statut', value: getStatusLabel(p.status) },
  ].filter(({ value }) => value)

  const story = [
    { title: 'Problème', text: p.problem },
    { title: 'Solution', text: p.solution },
    { title: 'Impact', text: p.impact },
  ].filter(({ text }) => text)

  return (
    <article className="project-detail">
      <header className="container project-header">
        <Link href="/projects" className="text-link">Toutes les réalisations</Link>
        <h1>{p.name}</h1>
        <p>{p.description}</p>
      </header>

      {projectImage && (
        <div className="container">
          <div className="project-visual">
            <Image
              src={projectImage}
              alt={p.imageAlt || `Interface du projet ${p.name}`}
              fill
              sizes="(max-width: 1296px) 100vw, 1200px"
              priority
            />
          </div>
        </div>
      )}

      <div className="container">
        <dl className="project-facts">
          {facts.map(({ label, value }) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <section className="section">
        <div className="container split">
          <div className="split-aside">
            <h2 className="section-title">Du besoin à la solution</h2>
            {p.highlight && <p className="section-desc">{p.highlight}</p>}
          </div>
          <div className="project-story">
            {story.map(({ title, text }) => (
              <section key={title}>
                <h3>{title}</h3>
                <p>{text}</p>
              </section>
            ))}
          </div>
        </div>
      </section>

      {p.features?.length > 0 && (
        <section className="section section--light">
          <div className="container split">
            <h2 className="section-title">Fonctionnalités clés</h2>
            <ul className="project-features">
              {p.features.map((feature) => <li key={feature}>{feature}</li>)}
            </ul>
          </div>
        </section>
      )}

      <section className="section">
        <div className="container">
          <h2 className="section-title">Autres réalisations</h2>
          <div className="project-grid project-next">
            {nextProjects.map((project) => <ProjectCard project={project} headingLevel="h3" key={project.id} />)}
          </div>
        </div>
      </section>

      <ClosingCta
        title="Vous avez un projet similaire ?"
        text="Parlons de votre besoin et voyons comment SmartDex peut construire une solution adaptée à votre activité."
      />
    </article>
  )
}
