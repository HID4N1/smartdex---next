import Link from 'next/link'
import PageHero from '../components/ui/PageHero'
import { createNoIndexMetadata } from '../lib/seo'

export const metadata = createNoIndexMetadata({
  path: '/404',
  title: 'Page introuvable | SmartDex',
  description: 'Cette page SmartDex est introuvable.',
})

export default function NotFound() {
  return (
    <PageHero
      title="Page introuvable"
      lead="La page demandée n’existe pas ou a été déplacée. Vous pouvez repartir de l’accueil, parcourir nos services ou nous écrire."
    >
      <div className="actions">
        <Link className="btn btn-primary" href="/">Retour à l’accueil</Link>
        <Link className="btn" href="/services">Voir nos services</Link>
        <Link className="btn" href="/contact">Nous contacter</Link>
      </div>
    </PageHero>
  )
}
