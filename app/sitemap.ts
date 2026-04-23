import type { MetadataRoute } from 'next'
import { listBlogRoutes } from '@/lib/cms/blog-storage'
import { SITE_URL, staticSiteRoutes } from '@/lib/site'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date()
  const blogRoutes = await listBlogRoutes()
  const siteRoutes = [...staticSiteRoutes, ...blogRoutes]

  return siteRoutes.map((route) => ({
    url: `${SITE_URL}${route}`,
    lastModified: now,
    changeFrequency: route.startsWith('/blog/') ? 'monthly' : route === '' ? 'weekly' : 'monthly',
    priority: route === '' ? 1 : route.startsWith('/services/') || route.startsWith('/works/') || route === '/contact' ? 0.8 : 0.7,
  }))
}
