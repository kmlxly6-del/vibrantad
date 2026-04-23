import type { Metadata } from 'next'
import Link from 'next/link'
import AdminShell from '@/components/admin/AdminShell'
import PostEditorForm from '@/components/admin/PostEditorForm'
import { saveCmsPostAction } from '@/app/admin/actions'
import { requireCmsUser } from '@/lib/cms/auth'
import { createEmptyPost } from '@/lib/cms/post-utils'

export const metadata: Metadata = {
  title: 'New Article | VibrantAd CMS',
  description: 'Create a new article in the VibrantAd CMS.',
}

type NewPostPageProps = {
  searchParams: Promise<{ error?: string }>
}

export default async function NewPostPage({ searchParams }: NewPostPageProps) {
  const user = await requireCmsUser()
  const post = createEmptyPost()
  const { error } = await searchParams

  return (
    <AdminShell
      title="Create New Article"
      description="Start a new draft, hand it to the team, or publish it immediately when the copy is ready."
      user={user}
    >
      {error ? (
        <div className="mb-6 rounded-2xl border border-[rgba(248,113,113,0.25)] bg-[rgba(248,113,113,0.08)] px-4 py-3 text-sm text-[rgba(254,226,226,0.9)]">
          {error}
        </div>
      ) : null}

      <div className="mb-6">
        <Link href="/admin" className="text-sm font-semibold text-[rgba(222,190,239,0.78)] transition hover:text-white">
          ← Back to dashboard
        </Link>
      </div>

      <PostEditorForm post={post} action={saveCmsPostAction} />
    </AdminShell>
  )
}
