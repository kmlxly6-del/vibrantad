import { seedBlogPosts } from '@/data/blog'
import { getCloudflareEnv } from '@/lib/cms/cloudflare'
import type { BlogPostRecord } from '@/lib/cms/types'
import { normalizePost, sortByPublishedDate } from '@/lib/cms/storage-shared'

type D1Row = {
  id: string
  slug: string
  title: string
  excerpt: string
  seo_title: string
  seo_description: string
  published_at: string | null
  created_at: string
  updated_at: string
  read_time: string
  category: string
  image: string
  author: string
  intro: string
  body: string
  status: BlogPostRecord['status']
}

type D1ApiEnvelope<T> = {
  success: boolean
  result: Array<{
    success?: boolean
    results?: T[]
    meta?: {
      changes?: number
    }
  }>
  errors?: Array<{ message?: string }>
}

function getD1Config() {
  const accountId = process.env.CLOUDFLARE_ACCOUNT_ID
  const databaseId = process.env.CLOUDFLARE_D1_DATABASE_ID
  const apiToken = process.env.CLOUDFLARE_D1_API_TOKEN

  if (!accountId || !databaseId || !apiToken) {
    return null
  }

  return { accountId, databaseId, apiToken }
}

function mapRowToRecord(row: D1Row): BlogPostRecord {
  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    excerpt: row.excerpt,
    seoTitle: row.seo_title,
    seoDescription: row.seo_description,
    publishedAt: row.published_at,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
    readTime: row.read_time,
    category: row.category,
    image: row.image,
    author: row.author,
    intro: row.intro,
    body: row.body,
    status: row.status,
  }
}

async function d1Query<T>(sql: string, params: Array<string | null> = []) {
  const env = await getCloudflareEnv()
  const bindingDb = env?.DB

  if (bindingDb) {
    const result = await bindingDb.prepare(sql).bind(...params).all<T>()
    return result.results || []
  }

  const config = getD1Config()

  if (!config) {
    throw new Error('Cloudflare D1 env is not configured.')
  }

  const response = await fetch(
    `https://api.cloudflare.com/client/v4/accounts/${config.accountId}/d1/database/${config.databaseId}/query`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${config.apiToken}`,
      },
      body: JSON.stringify({ sql, params }),
      cache: 'no-store',
    },
  )

  if (!response.ok) {
    throw new Error(`D1 request failed with status ${response.status}.`)
  }

  const data = (await response.json()) as D1ApiEnvelope<T>

  if (!data.success || data.errors?.length) {
    throw new Error(data.errors?.[0]?.message || 'D1 query failed.')
  }

  return data.result[0]?.results || []
}

async function d1Exec(sql: string, params: Array<string | null> = []) {
  const rows = await d1Query<Record<string, never>>(sql, params)
  return rows
}

export async function ensureD1SeedData() {
  const existing = await d1Query<{ total: number }>('SELECT COUNT(*) AS total FROM blog_posts')
  const total = Number(existing[0]?.total || 0)

  if (total > 0) {
    return
  }

  for (const post of seedBlogPosts) {
    await saveD1BlogPost(post)
  }
}

export async function listD1BlogPosts(options?: { includeDrafts?: boolean }) {
  await ensureD1SeedData()

  const rows = await d1Query<D1Row>(
    `
      SELECT id, slug, title, excerpt, seo_title, seo_description, published_at, created_at, updated_at, read_time,
             category, image, author, intro, body, status
      FROM blog_posts
      ${options?.includeDrafts ? '' : "WHERE status = 'published'"}
      ORDER BY COALESCE(published_at, updated_at) DESC
    `,
  )

  return sortByPublishedDate(rows.map(mapRowToRecord)).map(normalizePost)
}

export async function getD1BlogPostBySlug(slug: string, options?: { includeDrafts?: boolean }) {
  await ensureD1SeedData()

  const whereClause = options?.includeDrafts ? 'slug = ?' : "slug = ? AND status = 'published'"
  const rows = await d1Query<D1Row>(
    `
      SELECT id, slug, title, excerpt, seo_title, seo_description, published_at, created_at, updated_at, read_time,
             category, image, author, intro, body, status
      FROM blog_posts
      WHERE ${whereClause}
      LIMIT 1
    `,
    [slug],
  )

  const row = rows[0]
  return row ? normalizePost(mapRowToRecord(row)) : null
}

export async function getD1BlogPostById(id: string) {
  await ensureD1SeedData()

  const rows = await d1Query<D1Row>(
    `
      SELECT id, slug, title, excerpt, seo_title, seo_description, published_at, created_at, updated_at, read_time,
             category, image, author, intro, body, status
      FROM blog_posts
      WHERE id = ?
      LIMIT 1
    `,
    [id],
  )

  const row = rows[0]
  return row ? normalizePost(mapRowToRecord(row)) : null
}

export async function saveD1BlogPost(post: BlogPostRecord) {
  await d1Exec(
    `
      INSERT INTO blog_posts (
        id, slug, title, excerpt, seo_title, seo_description, published_at, created_at, updated_at, read_time,
        category, image, author, intro, body, status
      )
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      ON CONFLICT(id) DO UPDATE SET
        slug = excluded.slug,
        title = excluded.title,
        excerpt = excluded.excerpt,
        seo_title = excluded.seo_title,
        seo_description = excluded.seo_description,
        published_at = excluded.published_at,
        updated_at = excluded.updated_at,
        read_time = excluded.read_time,
        category = excluded.category,
        image = excluded.image,
        author = excluded.author,
        intro = excluded.intro,
        body = excluded.body,
        status = excluded.status
    `,
    [
      post.id,
      post.slug,
      post.title,
      post.excerpt,
      post.seoTitle,
      post.seoDescription,
      post.publishedAt,
      post.createdAt,
      post.updatedAt,
      post.readTime,
      post.category,
      post.image,
      post.author,
      post.intro,
      post.body,
      post.status,
    ],
  )

  return normalizePost(post)
}

export async function deleteD1BlogPost(id: string) {
  const existing = await getD1BlogPostById(id)

  if (!existing) {
    return null
  }

  await d1Exec('DELETE FROM blog_posts WHERE id = ?', [id])
  return existing
}
