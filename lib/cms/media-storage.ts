export type StoredMedia = {
  url: string
  key: string
  driver: 'local' | 'r2'
}

const LOCAL_UPLOADS_DIR = 'public/uploads/blog'

function sanitizeFilename(filename: string) {
  return filename.replace(/[^a-zA-Z0-9.-]/g, '-').replace(/-+/g, '-').toLowerCase()
}

function getMediaDriver() {
  return process.env.CMS_MEDIA_DRIVER || 'local'
}

async function ensureLocalUploadsDir() {
  const fs = await import('node:fs/promises')
  const path = await import('node:path')
  const dir = path.join(process.cwd(), LOCAL_UPLOADS_DIR)
  await fs.mkdir(dir, { recursive: true })
  return dir
}

async function storeLocalMedia(file: File) {
  const fs = await import('node:fs/promises')
  const path = await import('node:path')
  const dir = await ensureLocalUploadsDir()
  const extension = path.extname(file.name) || '.bin'
  const base = sanitizeFilename(path.basename(file.name, extension) || 'upload')
  const filename = `${Date.now()}-${base}${extension}`
  const buffer = Buffer.from(await file.arrayBuffer())
  const outputPath = path.join(dir, filename)

  await fs.writeFile(outputPath, buffer)

  return {
    url: `/uploads/blog/${filename}`,
    key: filename,
    driver: 'local',
  } satisfies StoredMedia
}

async function storeR2Media(file: File) {
  const { getCloudflareEnv } = await import('@/lib/cms/cloudflare')
  const env = await getCloudflareEnv()
  const bucket = env?.MEDIA_BUCKET

  if (!bucket) {
    throw new Error('MEDIA_BUCKET binding is not available in this environment.')
  }

  const extension = file.name.includes('.') ? `.${sanitizeFilename(file.name.split('.').pop() || 'bin')}` : ''
  const basename = sanitizeFilename(file.name.replace(/\.[^.]+$/, '') || 'upload')
  const key = `blog/${Date.now()}-${basename}${extension}`
  const buffer = await file.arrayBuffer()

  await bucket.put(key, buffer, {
    httpMetadata: {
      contentType: file.type,
    },
  })

  return {
    url: `/api/media/${key}`,
    key,
    driver: 'r2',
  } satisfies StoredMedia
}

export async function storeMediaFile(file: File) {
  const driver = getMediaDriver()

  if (driver === 'local') {
    return storeLocalMedia(file)
  }

  if (driver === 'r2') {
    return storeR2Media(file)
  }

  throw new Error(`CMS media driver "${driver}" is not implemented yet.`)
}
