import type { BlogSection } from '@/lib/cms/types'

export function sectionsToBody(sections: BlogSection[]) {
  return sections
    .map((section) => [`## ${section.heading}`, ...section.paragraphs].join('\n\n'))
    .join('\n\n')
    .trim()
}

export function bodyToSections(body: string): BlogSection[] {
  const normalized = body.replace(/\r\n/g, '\n').trim()

  if (!normalized) {
    return []
  }

  const lines = normalized.split('\n')
  const sections: BlogSection[] = []
  let current: BlogSection | null = null
  let paragraphBuffer: string[] = []

  const flushParagraph = () => {
    if (!current || paragraphBuffer.length === 0) {
      paragraphBuffer = []
      return
    }

    const paragraph = paragraphBuffer.join(' ').trim()

    if (paragraph) {
      current.paragraphs.push(paragraph)
    }

    paragraphBuffer = []
  }

  const ensureSection = () => {
    if (!current) {
      current = { heading: 'Overview', paragraphs: [] }
      sections.push(current)
    }
  }

  for (const line of lines) {
    const trimmed = line.trim()

    if (trimmed.startsWith('## ')) {
      flushParagraph()
      current = { heading: trimmed.slice(3).trim(), paragraphs: [] }
      sections.push(current)
      continue
    }

    if (!trimmed) {
      flushParagraph()
      continue
    }

    ensureSection()
    paragraphBuffer.push(trimmed)
  }

  flushParagraph()

  return sections.filter((section) => section.heading && section.paragraphs.length > 0)
}
