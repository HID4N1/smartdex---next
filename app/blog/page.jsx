import Link from 'next/link'
import './page.css'
import PageHero from '../../components/ui/PageHero'
import { getAllPosts } from '../../lib/posts'
import { frenchSpacing } from '../../lib/typography'
import { createPageMetadata } from '../../lib/seo'

export const metadata = createPageMetadata({
  path: '/blog',
  title: 'Blog digital, IA et logiciels au Maroc | SmartDex',
  description:
    'Articles et conseils sur le développement web, mobile, SaaS et la transformation digitale pour les entreprises au Maroc.',
  ogTitle: 'Blog SmartDex — Conseils digitaux Maroc',
  ogDescription: 'Articles sur le développement web, mobile, SaaS et IA pour entreprises marocaines.',
})

function formatDate(dateStr) {
  try {
    return new Date(dateStr).toLocaleDateString('fr-FR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    })
  } catch {
    return dateStr
  }
}

export default function BlogIndexPage() {
  const posts = getAllPosts()

  return (
    <div className="blog-page">
      <PageHero
        title="Blog & Ressources"
        lead="Conseils pratiques sur le web, mobile, SaaS et IA pour les entreprises marocaines."
      />

      <div className="section section--light">
        <div className="container">
          {posts.map((post) => (
            <article key={post.slug} className="blog-entry">
              <div className="blog-entry-meta">
                <span>{post.category}</span>
                <time dateTime={new Date(post.date).toISOString().slice(0, 10)}>{formatDate(post.date)}</time>
                <span>{post.readingTime}</span>
              </div>
              <div>
                <h2>
                  <Link href={`/blog/${post.slug}`}>{frenchSpacing(post.title)}</Link>
                </h2>
                <p>{frenchSpacing(post.description)}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  )
}
