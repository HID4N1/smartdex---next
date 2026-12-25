import Link from 'next/link'
import { MDXRemote } from 'next-mdx-remote/rsc'
import remarkGfm from 'remark-gfm'
import './page.css'
import ClosingCta from '../../../components/ui/ClosingCta'
import { getAllPosts, getPostBySlug } from '../../../lib/posts'
import { frenchSpacing } from '../../../lib/typography'
import { createPageMetadata } from '../../../lib/seo'

const titleOverrides = {
  'combien-coute-un-site-web-maroc-2026': 'Prix d’un site web au Maroc en 2026 | SmartDex',
  'pourquoi-entreprise-marocaine-application-mobile-2026': 'Application mobile au Maroc : quand investir ? | SmartDex',
  'transformation-digitale-tpe-pme-maroc-vision-2030': 'Transformation digitale des PME au Maroc | SmartDex',
  'saas-vs-logiciel-sur-mesure-maroc': 'SaaS ou logiciel sur mesure au Maroc | SmartDex',
  'systeme-reservation-en-ligne-maroc-2026': 'Système de réservation en ligne au Maroc | SmartDex',
}

const descriptionOverrides = {
  'pourquoi-entreprise-marocaine-application-mobile-2026': 'Site mobile, PWA ou application ? Un guide pour cadrer les fonctions, le budget et le devis de votre projet mobile au Maroc.',
  'transformation-digitale-tpe-pme-maroc-vision-2030': 'Guide de la transformation digitale des TPE et PME marocaines : priorités, technologies, étapes et opportunités à l’horizon 2030.',
  'systeme-reservation-en-ligne-maroc-2026': 'Découvrez comment choisir et mettre en place un système de réservation en ligne adapté aux entreprises marocaines en 2026.',
}

const slugify = (text) => text
  .normalize('NFD')
  .replace(/[\u0300-\u036f]/g, '')
  .toLowerCase()
  .replace(/[^a-z0-9]+/g, '-')
  .replace(/^-|-$/g, '')

const getText = (node) => {
  if (typeof node === 'string' || typeof node === 'number') return String(node)
  if (Array.isArray(node)) return node.map(getText).join('')
  return node?.props ? getText(node.props.children) : ''
}

const getSections = (content) => [...content.matchAll(/^## (.+)$/gm)].map(([, heading]) => {
  const label = heading.replace(/[*_`]/g, '').trim()
  return { id: slugify(label), label }
})

const mdxComponents = {
  // The page header already renders the article title.
  h1: () => null,
  h2: ({ children }) => <h2 id={slugify(getText(children))}>{frenchSpacing(children)}</h2>,
  table: ({ children }) => (
    <div className="blog-table-scroll" tabIndex={0} role="region" aria-label="Tableau">
      <table>{children}</table>
    </div>
  ),
}

const mdxOptions = { mdxOptions: { remarkPlugins: [remarkGfm] } }

export async function generateStaticParams() {
  const posts = getAllPosts()
  return posts.map(p => ({ slug: p.slug }))
}

export async function generateMetadata({ params }) {
  const { slug } = await Promise.resolve(params)
  const { frontmatter } = getPostBySlug(slug)
  const title = titleOverrides[slug] || `${frontmatter.title} | SmartDex`
  const description = descriptionOverrides[slug] || frontmatter.description

  return createPageMetadata({
    path: `/blog/${slug}`,
    title,
    description,
    ogTitle: frontmatter.title,
    ogDescription: frontmatter.description,
    type: 'article',
    publishedTime: frontmatter.date,
  })
}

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

export default async function BlogPostPage({ params }) {
  const { slug } = await Promise.resolve(params)
  const { frontmatter, content, primaryService } = getPostBySlug(slug)
  const sections = getSections(content)

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: frontmatter.title,
    description: frontmatter.description,
    datePublished: frontmatter.date,
    ...(frontmatter.updated ? { dateModified: frontmatter.updated } : {}),
    author: {
      '@type': 'Organization',
      name: 'SmartDex',
      url: 'https://www.smartdex.ma',
    },
    publisher: {
      '@type': 'Organization',
      name: 'SmartDex',
      logo: 'https://www.smartdex.ma/logo.png',
    },
  }

  return (
    <div className="article-page">
      <header className="container article-header">
        <Link className="text-link" href="/blog">Tous les articles</Link>
        <h1>{frenchSpacing(frontmatter.title)}</h1>
        <div className="article-meta">
          <span>{frontmatter.category || 'Général'}</span>
          <span>{formatDate(frontmatter.date)}</span>
          <span>{frontmatter.readingTime}</span>
        </div>
      </header>


      <div className="section--light">
      <div className="container article-layout">
        {sections.length > 1 && (
          <aside className="article-aside">
            <nav aria-labelledby="article-toc">
              <h2 id="article-toc">Dans cet article</h2>
              <ul>
                {sections.map(({ id, label }) => (
                  <li key={id}><a href={`#${id}`}>{frenchSpacing(label)}</a></li>
                ))}
              </ul>
            </nav>
          </aside>
        )}

        <div className="article-body">
          <article className="blog-prose">
            <MDXRemote source={content} components={mdxComponents} options={mdxOptions} />
          </article>

          {primaryService && (
            <aside className="article-service" aria-label="Service associé">
              <p>Le service SmartDex lié à cet article</p>
              <Link className="text-link" href={primaryService.serviceUrl}>{primaryService.service}</Link>
            </aside>
          )}
        </div>
      </div>

      <ClosingCta title="Vous avez un projet ?" />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
      />
      </div>
    </div>
  )
}
