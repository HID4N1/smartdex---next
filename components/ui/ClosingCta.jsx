import Link from 'next/link'
import { frenchSpacing } from '../../lib/typography'
import BrandMark from './BrandMark'

export default function ClosingCta({
  title = 'Prêt à lancer votre projet ?',
  text = 'Décrivez votre projet et recevez une estimation détaillée immédiatement.',
  primary = { href: '/devis', label: 'Obtenir une estimation instantanée' },
  secondary = { href: '/contact', label: 'Discuter de votre projet' },
}) {
  return (
    <section className="closing">
      <BrandMark className="closing-mark" />
      <div className="container closing-inner">
        <h2>{frenchSpacing(title)}</h2>
        <p>{frenchSpacing(text)}</p>
        <div className="actions">
          <Link href={primary.href} className="btn btn-primary">{primary.label}</Link>
          {secondary && (secondary.href.startsWith('/')
            ? <Link href={secondary.href} className="btn">{secondary.label}</Link>
            : <a href={secondary.href} className="btn">{secondary.label}</a>)}
        </div>
      </div>
    </section>
  )
}
