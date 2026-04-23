import type { Metadata } from 'next'
import Link from 'next/link'
import AdminShell from '@/components/admin/AdminShell'
import { requireCmsUser } from '@/lib/cms/auth'
import { listBlogPosts } from '@/lib/cms/blog-storage'

export const metadata: Metadata = {
  title: 'Admin Dashboard | VibrantAd',
  description: 'Internal dashboard to manage VibrantAd blog content.',
}

type DashboardPageProps = {
  searchParams: Promise<{ deleted?: string }>
}

export default async function AdminDashboardPage({ searchParams }: DashboardPageProps) {
  const user = await requireCmsUser()
  const posts = await listBlogPosts({ includeDrafts: true })
  const { deleted } = await searchParams

  const publishedCount = posts.filter((post) => post.status === 'published').length
  const draftCount = posts.length - publishedCount

  return (
    <AdminShell
      title="Content Dashboard"
      description="Manage blog articles, hand off draft work to copywriters, and keep public publishing in one place."
      user={user}
    >
      {deleted ? (
        <div className="mb-6 rounded-2xl border border-[rgba(74,222,128,0.2)] bg-[rgba(74,222,128,0.08)] px-4 py-3 text-sm text-[rgba(220,252,231,0.92)]">
          Article deleted successfully.
        </div>
      ) : null}

      <div className="grid gap-5 md:grid-cols-3">
        <div className="rounded-[28px] border border-[rgba(222,190,239,0.12)] bg-[rgba(255,255,255,0.03)] p-6">
          <p className="text-xs uppercase tracking-[0.18em] text-[rgba(222,190,239,0.52)]">Total Articles</p>
          <p className="mt-4 font-display text-5xl font-bold text-white">{posts.length}</p>
        </div>
        <div className="rounded-[28px] border border-[rgba(222,190,239,0.12)] bg-[rgba(255,255,255,0.03)] p-6">
          <p className="text-xs uppercase tracking-[0.18em] text-[rgba(222,190,239,0.52)]">Published</p>
          <p className="mt-4 font-display text-5xl font-bold text-white">{publishedCount}</p>
        </div>
        <div className="rounded-[28px] border border-[rgba(222,190,239,0.12)] bg-[rgba(255,255,255,0.03)] p-6">
          <p className="text-xs uppercase tracking-[0.18em] text-[rgba(222,190,239,0.52)]">Drafts</p>
          <p className="mt-4 font-display text-5xl font-bold text-white">{draftCount}</p>
        </div>
      </div>

      <section className="mt-8 rounded-[32px] border border-[rgba(222,190,239,0.12)] bg-[rgba(255,255,255,0.03)] p-6 md:p-8">
        <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-[rgba(222,190,239,0.52)]">Article Queue</p>
            <h2 className="mt-3 font-display text-4xl font-bold text-white">All blog articles</h2>
          </div>
          <Link
            href="/admin/posts/new"
            className="inline-flex w-fit rounded-full bg-gradient-to-r from-[#fadfd2] via-[#debeef] to-[#9b8fc0] px-5 py-3 text-sm font-semibold text-[#0d0b20] transition hover:-translate-y-0.5 hover:opacity-90"
          >
            Create New Article
          </Link>
        </div>

        <div className="grid gap-4">
          {posts.map((post) => (
            <Link
              key={post.id}
              href={`/admin/posts/${post.id}`}
              className="group rounded-[28px] border border-[rgba(222,190,239,0.1)] bg-[rgba(255,255,255,0.02)] p-5 transition hover:-translate-y-0.5 hover:border-[rgba(222,190,239,0.24)]"
            >
              <div className="flex flex-col gap-5 md:flex-row md:items-start md:justify-between">
                <div className="max-w-3xl">
                  <div className="flex flex-wrap gap-3 text-[11px] uppercase tracking-[0.18em] text-[rgba(222,190,239,0.52)]">
                    <span>{post.category}</span>
                    <span>{post.readTime}</span>
                    <span>{post.status}</span>
                  </div>
                  <h3 className="mt-4 font-display text-2xl font-bold text-white">{post.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-[rgba(222,190,239,0.68)]">{post.excerpt}</p>
                </div>

                <div className="min-w-[210px] rounded-2xl border border-[rgba(222,190,239,0.08)] bg-[rgba(255,255,255,0.03)] p-4 text-sm">
                  <p className="font-semibold text-white">Last updated</p>
                  <p className="mt-1 text-[rgba(222,190,239,0.62)]">{new Date(post.updatedAt).toLocaleString('en-MY')}</p>
                  <p className="mt-4 font-semibold text-white">Live URL</p>
                  <p className="mt-1 text-[rgba(222,190,239,0.62)]">/blog/{post.slug || 'draft-slug'}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </AdminShell>
  )
}
