import type { BlogPostRecord, BlogPostStatus } from '@/lib/cms/types'

export function slugify(input: string) {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
}

export function estimateReadTime(text: string) {
  const words = text.trim().split(/\s+/).filter(Boolean).length
  const minutes = Math.max(1, Math.ceil(words / 180))
  return `${minutes} min read`
}

export function createEmptyPost(): BlogPostRecord {
  const now = new Date().toISOString()

  return {
    id: crypto.randomUUID(),
    slug: '',
    title: '',
    excerpt: '',
    seoTitle: '',
    seoDescription: '',
    publishedAt: null,
    createdAt: now,
    updatedAt: now,
    readTime: '1 min read',
    category: 'Insights',
    image: '/stock/blog-web-redesign.jpg',
    author: 'VibrantAd Team',
    intro: '',
    body: '',
    status: 'draft',
  }
}

export function buildPostFromFormData(formData: FormData, existing: BlogPostRecord | null) {
  const title = String(formData.get('title') || '').trim()
  const rawSlug = String(formData.get('slug') || '').trim()
  const slug = slugify(rawSlug || title)
  const excerpt = String(formData.get('excerpt') || '').trim()
  const seoTitle = String(formData.get('seoTitle') || '').trim() || title
  const seoDescription = String(formData.get('seoDescription') || '').trim() || excerpt
  const category = String(formData.get('category') || '').trim() || 'Insights'
  const image = String(formData.get('image') || '').trim() || '/stock/blog-web-redesign.jpg'
  const author = String(formData.get('author') || '').trim() || 'VibrantAd Team'
  const intro = String(formData.get('intro') || '').trim()
  const body = String(formData.get('body') || '').trim()
  const requestedStatus = String(formData.get('status') || '').trim()
  const status: BlogPostStatus = requestedStatus === 'published' ? 'published' : 'draft'
  const now = new Date().toISOString()

  if (!title || !slug || !excerpt || !intro || !body) {
    throw new Error('Please complete the title, slug, excerpt, intro, and article body fields.')
  }

  return {
    id: existing?.id || crypto.randomUUID(),
    slug,
    title,
    excerpt,
    seoTitle,
    seoDescription,
    publishedAt: status === 'published' ? existing?.publishedAt || now.slice(0, 10) : existing?.publishedAt || null,
    createdAt: existing?.createdAt || now,
    updatedAt: now,
    readTime: estimateReadTime([title, excerpt, intro, body].join(' ')),
    category,
    image,
    author,
    intro,
    body,
    status,
  } satisfies BlogPostRecord
}
