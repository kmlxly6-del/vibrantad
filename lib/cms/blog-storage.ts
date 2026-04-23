import type { BlogPostRecord } from '@/lib/cms/types'
import { deleteD1BlogPost, getD1BlogPostById, getD1BlogPostBySlug, listD1BlogPosts, saveD1BlogPost } from '@/lib/cms/blog-storage-d1'
import {
  deleteLocalBlogPost,
  getLocalBlogPostById,
  getLocalBlogPostBySlug,
  listLocalBlogPosts,
  saveLocalBlogPost,
} from '@/lib/cms/blog-storage-local'

function getStorageDriver() {
  if (process.env.CMS_STORAGE_DRIVER) {
    return process.env.CMS_STORAGE_DRIVER
  }

  if (process.env.CLOUDFLARE_ACCOUNT_ID && process.env.CLOUDFLARE_D1_DATABASE_ID && process.env.CLOUDFLARE_D1_API_TOKEN) {
    return 'd1'
  }

  return 'local'
}

export async function listBlogPosts(options?: { includeDrafts?: boolean }) {
  return getStorageDriver() === 'd1' ? listD1BlogPosts(options) : listLocalBlogPosts(options)
}

export async function getBlogPostBySlug(slug: string, options?: { includeDrafts?: boolean }) {
  return getStorageDriver() === 'd1' ? getD1BlogPostBySlug(slug, options) : getLocalBlogPostBySlug(slug, options)
}

export async function getBlogPostById(id: string) {
  return getStorageDriver() === 'd1' ? getD1BlogPostById(id) : getLocalBlogPostById(id)
}

export async function saveBlogPost(post: BlogPostRecord) {
  return getStorageDriver() === 'd1' ? saveD1BlogPost(post) : saveLocalBlogPost(post)
}

export async function deleteBlogPost(id: string) {
  return getStorageDriver() === 'd1' ? deleteD1BlogPost(id) : deleteLocalBlogPost(id)
}

export async function listBlogSlugs() {
  const posts = await listBlogPosts()
  return posts.map((post) => post.slug)
}

export async function listBlogRoutes() {
  const posts = await listBlogPosts()
  return posts.map((post) => `/blog/${post.slug}`)
}
