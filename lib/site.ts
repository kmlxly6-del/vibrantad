import { serviceSlugs } from '@/data/services'
import { workSlugs } from '@/data/works'

export const SITE_URL = 'https://vibrantad.com'

export const staticSiteRoutes = [
  '',
  '/about',
  '/services',
  '/contact',
  '/works',
  '/showcase',
  '/blog',
  '/careers',
  ...serviceSlugs.map((slug) => `/services/${slug}`),
  ...workSlugs.map((slug) => `/works/${slug}`),
]
