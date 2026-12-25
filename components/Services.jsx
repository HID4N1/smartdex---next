import Link from 'next/link'
import { getServiceDetails } from '../services'
import ClosingCta from './ui/ClosingCta'
import PageHero from './ui/PageHero'
import './Services.css'

export default function Services() {
  return (
    <div className="services-page">
      <PageHero
        title="Nos Services"
        lead="Des solutions sur mesure pour chaque besoin digital. De la conception à la mise en production, nous accompagnons vos projets avec expertise et innovation."
      >
        <div className="actions">
          <Link href="/devis" className="btn btn-primary">Obtenir une estimation instantanée</Link>
          <Link href="/projects" className="btn">Voir nos réalisations</Link>
        </div>
      </PageHero>

      <div className="section section--light">
        <div className="container">
          {getServiceDetails().map((service) => (
            <article className="service" key={service.key}>
              <h2>{service.title}</h2>
              <div className="service-body">
                <p>{service.desc}</p>
                {service.href && <Link className="text-link" href={service.href}>{service.linkLabel}</Link>}
              </div>
              <ul aria-label="Technologies et outils">
                {service.tools.map((tool) => <li key={tool}>{tool}</li>)}
              </ul>
            </article>
          ))}
        </div>
      </div>

      <ClosingCta
        title="Vous avez un projet ? Discutons-en !"
        text="Nous vous proposons un devis personnalisé adapté à vos besoins spécifiques."
      />
    </div>
  )
}
