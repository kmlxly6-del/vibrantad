'use client'

import { useState, useTransition } from 'react'

type MediaUploaderProps = {
  initialValue: string
  inputName?: string
}

export default function MediaUploader({ initialValue, inputName = 'image' }: MediaUploaderProps) {
  const [imageValue, setImageValue] = useState(initialValue)
  const [message, setMessage] = useState<string | null>(null)
  const [isPending, startTransition] = useTransition()

  async function handleFileSelection(file: File | null) {
    if (!file) {
      return
    }

    setMessage(null)

    startTransition(async () => {
      const body = new FormData()
      body.append('file', file)

      try {
        const response = await fetch('/api/admin/media', {
          method: 'POST',
          body,
        })

        const payload = (await response.json()) as { url?: string; error?: string }

        if (!response.ok || !payload.url) {
          throw new Error(payload.error || 'Upload failed.')
        }

        setImageValue(payload.url)
        setMessage('Image uploaded and linked to this article.')
      } catch (error) {
        setMessage(error instanceof Error ? error.message : 'Upload failed.')
      }
    })
  }

  return (
    <div className="space-y-4">
      <label className="block text-sm font-semibold text-[rgba(250,223,210,0.88)]">
        Cover Image URL
        <input
          name={inputName}
          value={imageValue}
          onChange={(event) => setImageValue(event.target.value)}
          className="mt-2 w-full rounded-2xl border border-[rgba(222,190,239,0.14)] bg-[rgba(255,255,255,0.03)] px-4 py-3 text-sm text-white outline-none transition placeholder:text-[rgba(222,190,239,0.32)] focus:border-[rgba(222,190,239,0.35)] focus:bg-[rgba(255,255,255,0.05)]"
          placeholder="/stock/blog-web-redesign.jpg or uploaded asset URL"
        />
      </label>

      <div className="rounded-2xl border border-dashed border-[rgba(222,190,239,0.18)] bg-[rgba(255,255,255,0.02)] p-4">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm font-semibold text-white">Upload cover image</p>
            <p className="mt-1 text-xs leading-6 text-[rgba(222,190,239,0.62)]">
              JPG, PNG, WEBP, or GIF up to 8 MB. Local uploads are saved into <code>/public/uploads/blog</code>.
            </p>
          </div>

          <label className="inline-flex cursor-pointer items-center justify-center rounded-full border border-[rgba(222,190,239,0.18)] px-4 py-2 text-sm font-semibold text-white transition hover:border-[rgba(255,255,255,0.3)] hover:bg-[rgba(255,255,255,0.05)]">
            {isPending ? 'Uploading...' : 'Choose File'}
            <input
              type="file"
              accept="image/png,image/jpeg,image/webp,image/gif"
              className="hidden"
              onChange={(event) => {
                const file = event.target.files?.[0] || null
                void handleFileSelection(file)
                event.target.value = ''
              }}
            />
          </label>
        </div>

        {message ? <p className="mt-3 text-sm text-[rgba(222,190,239,0.76)]">{message}</p> : null}
      </div>

      {imageValue ? (
        <div className="overflow-hidden rounded-2xl border border-[rgba(222,190,239,0.12)] bg-[rgba(255,255,255,0.03)]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={imageValue} alt="Cover preview" className="aspect-[16/9] w-full object-cover" />
        </div>
      ) : null}
    </div>
  )
}
