export type BlogPostStatus = 'draft' | 'published'

export type UserRole = 'admin' | 'copywriter'

export type BlogPostRecord = {
  id: string
  slug: string
  title: string
  excerpt: string
  seoTitle: string
  seoDescription: string
  publishedAt: string | null
  createdAt: string
  updatedAt: string
  readTime: string
  category: string
  image: string
  author: string
  intro: string
  body: string
  status: BlogPostStatus
}

export type BlogSection = {
  heading: string
  paragraphs: string[]
}

export type CmsUser = {
  email: string
  password: string
  name: string
  role: UserRole
}

export type CmsSessionUser = Omit<CmsUser, 'password'>
