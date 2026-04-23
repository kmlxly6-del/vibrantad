import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import AdminShell from '@/components/admin/AdminShell'
import PostEditorForm from '@/components/admin/PostEditorForm'
import { deleteCmsPostAction, saveCmsPostAction } from '@/app/admin/actions'
import { requireCmsUser } from '@/lib/cms/auth'
import { getBlogPostById } from '@/lib/cms/blog-storage'

type EditPostPageProps = {
  params: Promise<{ id: string }>
  searchParams: Promise<{ error?: string; saved?: string }>
}

export async function generateMetadata({ params }: EditPostPageProps): Promise<Metadata> {
  const { id } = await params
  const post = await getBlogPostById(id)

  return {
    title: post ? `${post.title} | VibrantAd CMS` : 'Article Editor | VibrantAd CMS',
  }
}

export default async function EditPostPage({ params, searchParams }: EditPostPageProps) {
  const user = await requireCmsUser()
  const { id } = await params
  const { error, saved } = await searchParams
  const post = await getBlogPostById(id)

  if (!post) {
    notFound()
  }

  return (
    <AdminShell
      title="Edit Article"
      description="Update copy, metadata, and publishing status from one place."
      user={user}
    >
      {error ? (
        <div className="mb-6 rounded-2xl border border-[rgba(248,113,113,0.25)] bg-[rgba(248,113,113,0.08)] px-4 py-3 text-sm text-[rgba(254,226,226,0.9)]">
          {error}
        </div>
      ) : null}

      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <Link href="/admin" className="text-sm font-semibold text-[rgba(222,190,239,0.78)] transition hover:text-white">
          ← Back to dashboard
        </Link>
        {post.slug ? (
          <Link
            href={`/blog/${post.slug}`}
            className="text-sm font-semibold text-[rgba(222,190,239,0.78)] transition hover:text-white"
          >
            Open public article →
          </Link>
        ) : null}
      </div>

      <PostEditorForm
        post={post}
        action={saveCmsPostAction}
        canDelete={user.role === 'admin'}
        deleteAction={deleteCmsPostAction}
        saved={saved === '1'}
      />
    </AdminShell>
  )
}
