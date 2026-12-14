import { getAllPosts } from '../lib/posts'
import { getProjects } from '../services'
import { getAbsoluteUrl, indexableRoutes } from '../lib/seo'

export default function sitemap() {
  const staticRoutes = indexableRoutes.map((route) => ({
    url: getAbsoluteUrl(route.path),
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }))

  const blogRoutes = getAllPosts().map((post) => ({
    url: getAbsoluteUrl(`/blog/${post.slug}`),
    ...(post.updated || post.date ? { lastModified: new Date(post.updated || post.date) } : {}),
    changeFrequency: 'monthly',
    priority: 0.8,
  }))

  const projectRoutes = getProjects().map((project) => ({
    url: getAbsoluteUrl(`/projects/${project.id}`),
    changeFrequency: 'monthly',
    priority: 0.6,
  }))

  return [...staticRoutes, ...blogRoutes, ...projectRoutes]
}
