type MinimalD1Result<T> = {
  results?: T[]
}

type MinimalD1PreparedStatement = {
  bind(...params: Array<string | null>): {
    all<T>(): Promise<MinimalD1Result<T>>
    first<T>(): Promise<T | null>
    run<T>(): Promise<MinimalD1Result<T>>
  }
}

type MinimalD1Database = {
  prepare(sql: string): MinimalD1PreparedStatement
}

type MinimalR2Bucket = {
  put(
    key: string,
    value: ArrayBuffer,
    options?: {
      httpMetadata?: {
        contentType?: string
      }
    },
  ): Promise<unknown>
  get(key: string): Promise<{
    body: ReadableStream<Uint8Array> | null
    httpMetadata?: {
      contentType?: string
    }
    writeHttpMetadata?: (headers: Headers) => void
    httpEtag?: string
  } | null>
}

type MinimalCloudflareEnv = {
  DB?: MinimalD1Database
  MEDIA_BUCKET?: MinimalR2Bucket
  [key: string]: unknown
}

export async function getCloudflareEnv() {
  try {
    const { getCloudflareContext } = await import('@opennextjs/cloudflare')
    const context = await getCloudflareContext({ async: true })
    return context.env as MinimalCloudflareEnv
  } catch {
    return null
  }
}
