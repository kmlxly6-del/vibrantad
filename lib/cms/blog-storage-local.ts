import { seedBlogPosts } from '@/data/blog'
import type { BlogPostRecord } from '@/lib/cms/types'
import { normalizePost, sortByPublishedDate } from '@/lib/cms/storage-shared'

const LOCAL_STORE_FILE = 'data/blog-posts.generated.json'

async function getLocalStorePath() {
  const path = await import('node:path')
  return path.join(process.cwd(), LOCAL_STORE_FILE)
}

async function readLocalStore() {
  const fs = await import('node:fs/promises')
  const filePath = await getLocalStorePath()

  try {
    const raw = await fs.readFile(filePath, 'utf8')
    return JSON.parse(raw) as BlogPostRecord[]
  } catch (error) {
    const typedError = error as NodeJS.ErrnoException

    if (typedError.code === 'ENOENT') {
      await fs.writeFile(filePath, JSON.stringify(seedBlogPosts, null, 2))
      return structuredClone(seedBlogPosts)
    }

    throw error
  }
}

async function writeLocalStore(posts: BlogPostRecord[]) {
  const fs = await import('node:fs/promises')
  const filePath = await getLocalStorePath()
  await fs.writeFile(filePath, JSON.stringify(posts, null, 2))
}

export async function listLocalBlogPosts(options?: { includeDrafts?: boolean }) {
  const posts = await readLocalStore()
  const filtered = options?.includeDrafts ? posts : posts.filter((post) => post.status === 'published')
  return sortByPublishedDate(filtered).map(normalizePost)
}

export async function getLocalBlogPostBySlug(slug: string, options?: { includeDrafts?: boolean }) {
  const posts = await listLocalBlogPosts(options)
  return posts.find((post) => post.slug === slug)
}

export async function getLocalBlogPostById(id: string) {
  const posts = await readLocalStore()
  const post = posts.find((item) => item.id === id)
  return post ? normalizePost(post) : null
}

export async function saveLocalBlogPost(post: BlogPostRecord) {
  const posts = await readLocalStore()
  const nextPosts = posts.some((item) => item.id === post.id)
    ? posts.map((item) => (item.id === post.id ? post : item))
    : [post, ...posts]

  await writeLocalStore(nextPosts)

  return normalizePost(post)
}

export async function deleteLocalBlogPost(id: string) {
  const posts = await readLocalStore()
  const target = posts.find((post) => post.id === id)

  if (!target) {
    return null
  }

  await writeLocalStore(posts.filter((post) => post.id !== id))

  return normalizePost(target)
}
