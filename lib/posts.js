import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'
import readingTime from 'reading-time'
import { blogServiceMap } from '../data/blogServiceMap'

const formatReadingTime = (raw) => `${Math.max(1, Math.ceil(readingTime(raw).minutes))} min de lecture`

const postsDir = path.join(process.cwd(), 'posts')

export function getAllPosts() {
  const files = fs.readdirSync(postsDir).filter(f => f.endsWith('.mdx'))
  return files
    .map(filename => {
      const slug = filename.replace('.mdx', '')
      const raw = fs.readFileSync(path.join(postsDir, filename), 'utf8')
      const { data } = matter(raw)
      return {
        slug,
        title: data.title,
        description: data.description,
        date: data.date,
        updated: data.updated || null,
        category: data.category || 'Général',
        readingTime: formatReadingTime(raw),
        primaryService: blogServiceMap[slug] || null,
      }
    })
    .sort((a, b) => new Date(b.date) - new Date(a.date))
}

export function getPostBySlug(slug) {
  const filePath = path.join(postsDir, `${slug}.mdx`)
  const raw = fs.readFileSync(filePath, 'utf8')
  const { data, content } = matter(raw)
  return {
    frontmatter: { ...data, readingTime: formatReadingTime(raw) },
    content,
    primaryService: blogServiceMap[slug] || null,
  }
}
