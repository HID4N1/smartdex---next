import Link from 'next/link'
import BrandMark from '../../components/ui/BrandMark'
import ClosingCta from '../../components/ui/ClosingCta'
import PageHero from '../../components/ui/PageHero'
import { getPartners } from '../../services'
import { createPageMetadata } from '../../lib/seo'
import './About.css'

export const metadata = createPageMetadata({
  path: '/about',
  title: 'À propos de SmartDex | Agence digitale au Maroc',
  description: 'Découvrez SmartDex, agence digitale marocaine spécialisée en développement web, mobile, logiciels métier, SaaS et intelligence artificielle.',
  ogTitle: 'À propos — SmartDex',
  ogDescription: 'Agence digitale basée à Casablanca, spécialisée en web, mobile, SaaS, logiciels métier et IA.',
})

const values = [
  { title: 'Innovation', desc: 'Nous explorons constamment les nouvelles technologies pour offrir des solutions avant-gardistes.' },
  { title: 'Fiabilité', desc: 'Solutions stables, sécurisées et performantes pour une confiance totale.' },
  { title: 'Excellence', desc: 'Précision et exigence sur chaque ligne de code pour une qualité irréprochable.' },
  { title: 'Impact', desc: 'Conscience et durabilité dans nos développements pour un avenir meilleur.' },
]

export default function About() {
  return (
    <div className="about-page">
      <PageHero
        title="SmartDex, l’intelligence digitale au service de vos ambitions"
        lead="Nous sommes une équipe d’experts passionnés par la technologie, unissant innovation, design et performance pour créer des solutions qui propulsent vos projets vers le futur."
        media={<BrandMark className="about-mark" />}
      >
        <div className="actions">
          <Link href="/projects" className="btn btn-primary">Voir nos réalisations</Link>
          <Link href="/contact" className="btn">Nous contacter</Link>
        </div>
      </PageHero>

      <section className="section section--cyan" id="mission">
        <div className="container split">
          <h2 className="section-title">Simplifier la technologie, amplifier vos performances</h2>
          <div className="about-mission">
            <p>
              Chez SmartDex, nous croyons que la technologie doit être un levier de croissance accessible et performant.
            </p>
            <p>
              Notre mission est d&apos;accompagner les entreprises dans leur transformation digitale à travers des solutions
              logicielles, web et mobiles innovantes, durables et intelligentes.
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container split">
          <h2 className="section-title">Ce qui guide notre travail</h2>
          <div className="rows">
            {values.map(({ title, desc }) => (
              <article className="row" key={title}>
                <h3>{title}</h3>
                <p>{desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--light">
        <div className="container split">
          <div>
            <h2 className="section-title">Nos Partenaires</h2>
            <p className="section-desc">Des entreprises qui nous font confiance pour leurs projets digitaux.</p>
          </div>
          <ul className="about-partners">
            {getPartners().map((partner) => <li key={partner}>{partner}</li>)}
          </ul>
        </div>
      </section>

      <ClosingCta
        title="Vous partagez notre vision de l’innovation ?"
        text="Confiez-nous votre prochain projet : décrivez-le en quelques minutes et recevez une première estimation."
      />
    </div>
  )
}
