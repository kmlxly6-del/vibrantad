import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { listBlogPosts } from '@/lib/cms/blog-storage'

export const metadata: Metadata = {
  title: 'Blog | VibrantAd Insights on Digital Growth',
  description:
    'Read VibrantAd insights on website strategy, social media systems, AI automation, and digital growth for Malaysian brands.',
}

export default async function BlogPage() {
  const blogPosts = await listBlogPosts()
  const featuredPost = blogPosts[0]
  const morePosts = blogPosts.slice(1)

  return (
    <div className="bg-[#0d0b20] text-white">
      <section className="relative overflow-hidden pt-32 pb-20">
        <div className="absolute inset-0 grid-overlay pointer-events-none" />
        <div className="absolute left-[7%] top-20 h-72 w-72 rounded-full bg-[#59529c]/28 blur-3xl" />
        <div className="absolute right-[10%] top-28 h-72 w-72 rounded-full bg-[#debeef]/10 blur-3xl" />

        <div className="relative mx-auto max-w-[1440px] px-6 md:px-12 xl:px-24">
          <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] xl:gap-20">
            <div>
              <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-[rgba(222,190,239,0.2)] bg-[rgba(222,190,239,0.05)] px-4 py-2">
                <span className="h-2 w-2 rounded-full bg-[#4ade80] animate-pulse" />
                <span className="text-xs font-semibold uppercase tracking-[0.1em] text-[#debeef]">Blog & Insights</span>
              </div>

              <h1 className="mb-6 font-display text-[clamp(2.8rem,5vw,4.7rem)] font-bold leading-[1.02] tracking-tight">
                Ideas, frameworks, and
                <br />
                practical notes on
                <span className="gradient-text"> digital growth.</span>
              </h1>

              <p className="max-w-[520px] text-lg leading-relaxed text-[rgba(250,223,210,0.72)]">
                We write about websites, social systems, automation, and the decisions that make digital work easier to
                run and easier to scale.
              </p>
            </div>

            {featuredPost ? (
              <Link
                href={`/blog/${featuredPost.slug}`}
                className="group relative overflow-hidden rounded-3xl border border-[rgba(222,190,239,0.12)] bg-[#16142e] shadow-[0_40px_100px_rgba(0,0,0,0.45)]"
              >
                <div className="relative aspect-[4/3]">
                  <Image
                    src={featuredPost.image}
                    alt={featuredPost.title}
                    fill
                    className="object-cover transition duration-700 group-hover:scale-105"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0d0b20] via-[#0d0b20]/20 to-transparent" />
                  <div className="absolute left-6 top-6 inline-flex rounded-full border border-[rgba(255,255,255,0.18)] bg-[rgba(13,11,32,0.4)] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-white backdrop-blur-sm">
                    Featured
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <div className="mb-3 flex flex-wrap gap-3 text-[11px] uppercase tracking-[0.18em] text-[rgba(222,190,239,0.62)]">
                      <span>{featuredPost.category}</span>
                      <span>{featuredPost.readTime}</span>
                    </div>
                    <h2 className="font-display text-3xl font-bold leading-tight text-white">{featuredPost.title}</h2>
                    <p className="mt-3 max-w-xl text-sm leading-7 text-[rgba(250,223,210,0.74)]">{featuredPost.excerpt}</p>
                  </div>
                </div>
              </Link>
            ) : (
              <div className="rounded-3xl border border-[rgba(222,190,239,0.12)] bg-[#16142e] p-8 text-[rgba(222,190,239,0.68)]">
                No published articles yet. The team can add the first one from `/admin`.
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="pb-24">
        <div className="mx-auto max-w-[1440px] px-6 md:px-12 xl:px-24">
          <div className="mb-10 flex items-end justify-between gap-6">
            <div>
              <div className="mb-4 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.1em] text-[#debeef]">
                <span className="h-px w-5 bg-[#debeef]" />
                Latest Posts
              </div>
              <h2 className="font-display text-4xl font-bold tracking-tight">Recent writing from our team</h2>
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {morePosts.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group flex h-full flex-col overflow-hidden rounded-[28px] border border-[rgba(222,190,239,0.12)] bg-[rgba(255,255,255,0.03)] transition hover:-translate-y-1 hover:border-[rgba(222,190,239,0.24)]"
              >
                <div className="relative aspect-[16/11] overflow-hidden">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    className="object-cover transition duration-700 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[rgba(13,11,32,0.8)] via-transparent to-transparent" />
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <div className="mb-4 flex flex-wrap gap-3 text-[11px] uppercase tracking-[0.18em] text-[rgba(222,190,239,0.52)]">
                    <span>{post.category}</span>
                    <span>{post.readTime}</span>
                  </div>
                  <h3 className="font-display text-2xl font-bold leading-tight text-white">{post.title}</h3>
                  <p className="mt-4 flex-1 text-sm leading-7 text-[rgba(222,190,239,0.68)]">{post.excerpt}</p>
                  <p className="mt-6 text-sm font-semibold text-[#debeef]">Read article</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
