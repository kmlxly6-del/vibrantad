import { getCurrentCmsUser } from '@/lib/cms/auth'
import { storeMediaFile } from '@/lib/cms/media-storage'

const MAX_FILE_SIZE = 8 * 1024 * 1024
const ALLOWED_TYPES = new Set(['image/jpeg', 'image/png', 'image/webp', 'image/gif'])

export async function POST(request: Request) {
  const user = await getCurrentCmsUser()

  if (!user) {
    return Response.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const formData = await request.formData()
  const file = formData.get('file')

  if (!(file instanceof File)) {
    return Response.json({ error: 'No file provided.' }, { status: 400 })
  }

  if (!ALLOWED_TYPES.has(file.type)) {
    return Response.json({ error: 'Unsupported file type.' }, { status: 400 })
  }

  if (file.size > MAX_FILE_SIZE) {
    return Response.json({ error: 'File exceeds 8 MB limit.' }, { status: 400 })
  }

  try {
    const stored = await storeMediaFile(file)
    return Response.json(stored)
  } catch (error) {
    return Response.json(
      { error: error instanceof Error ? error.message : 'Unable to store media file.' },
      { status: 500 },
    )
  }
}
