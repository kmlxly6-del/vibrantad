import { getCloudflareEnv } from '@/lib/cms/cloudflare'

type MediaRouteProps = {
  params: Promise<{ key: string[] }>
}

export async function GET(_request: Request, { params }: MediaRouteProps) {
  const { key } = await params
  const objectKey = key.join('/')
  const env = await getCloudflareEnv()
  const bucket = env?.MEDIA_BUCKET

  if (!bucket) {
    return new Response('Media bucket is not configured.', { status: 404 })
  }

  const object = await bucket.get(objectKey)

  if (!object || !object.body) {
    return new Response('File not found.', { status: 404 })
  }

  const headers = new Headers()

  if (object.writeHttpMetadata) {
    object.writeHttpMetadata(headers)
  }

  if (object.httpMetadata?.contentType) {
    headers.set('content-type', object.httpMetadata.contentType)
  }

  if (object.httpEtag) {
    headers.set('etag', object.httpEtag)
  }

  return new Response(object.body, { headers })
}
