import Image from 'next/image'
import Link from 'next/link'
import { frenchSpacing } from '../../lib/typography'

/**
 * Shared page introduction. Pass `image` ({ src, alt, href }) to show a project
 * visual that runs to the right edge of the window, or `media` for custom content.
 */
export default function PageHero({ title, lead, image, media, children }) {
  const hasMedia = Boolean(image || media)
  const picture = image && (
    <Image src={image.src} alt={image.alt} fill priority sizes="(max-width: 900px) 100vw, 60vw" />
  )

  return (
    <header className={`page-hero${hasMedia ? ' page-hero--media' : ''}`}>
      <div className="container page-hero-inner">
        <div className="page-hero-copy">
          <h1>{frenchSpacing(title)}</h1>
          {lead && <p className="page-hero-lead">{frenchSpacing(lead)}</p>}
          {children}
        </div>
        {image && (image.href
          ? <Link className="page-hero-media" href={image.href}>{picture}</Link>
          : <div className="page-hero-media">{picture}</div>)}
        {media}
      </div>
    </header>
  )
}
