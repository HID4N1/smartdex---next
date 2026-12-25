import PageHero from './ui/PageHero'
import ClosingCta from './ui/ClosingCta'
import ProjectsClient from './ProjectsClient'
import './Projects.css'

export default function Projects() {
  return (
    <div className="projects-page">
      <PageHero
        title="Nos projets digitaux"
        lead="ERP, plateformes SaaS, applications terrain et sites web conçus pour des entreprises au Maroc. Chaque projet détaille le problème de départ et la solution livrée."
      />
      <div className="section section--light projects-list">
        <div className="container">
          <ProjectsClient />
        </div>
      </div>
      <ClosingCta
        title="Vous avez un projet similaire ?"
        text="Parlons de votre besoin et voyons comment SmartDex peut construire une solution adaptée à votre activité."
      />
    </div>
  )
}
