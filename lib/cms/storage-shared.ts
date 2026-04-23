import { bodyToSections } from '@/lib/cms/blog-content'
import type { BlogPostRecord } from '@/lib/cms/types'

export type BlogPostWithSections = BlogPostRecord & {
  sections: ReturnType<typeof bodyToSections>
}

export function normalizePost(post: BlogPostRecord): BlogPostWithSections {
  return {
    ...post,
    sections: bodyToSections(post.body),
  }
}

export function sortByPublishedDate(posts: BlogPostRecord[]) {
  return [...posts].sort((a, b) => {
    const aTime = a.publishedAt ? new Date(a.publishedAt).getTime() : new Date(a.updatedAt).getTime()
    const bTime = b.publishedAt ? new Date(b.publishedAt).getTime() : new Date(b.updatedAt).getTime()
    return bTime - aTime
  })
}
