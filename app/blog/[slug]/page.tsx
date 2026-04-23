import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getBlogPostBySlug, listBlogPosts, listBlogSlugs } from '@/lib/cms/blog-storage'

type BlogPageProps = {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  const slugs = await listBlogSlugs()
  return slugs.map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: BlogPageProps): Promise<Metadata> {
  const { slug } = await params
  const post = await getBlogPostBySlug(slug)

  if (!post) {
    return {
      title: 'Article Not Found | VibrantAd',
    }
  }

  return {
    title: post.seoTitle,
    description: post.seoDescription,
  }
}

export default async function BlogPostPage({ params }: BlogPageProps) {
  const { slug } = await params
  const post = await getBlogPostBySlug(slug)

  if (!post) {
    notFound()
  }

  const blogPosts = await listBlogPosts()
  const relatedPosts = blogPosts.filter((item) => item.slug !== post.slug).slice(0, 2)

  return (
    <div className="bg-[#0d0b20] text-white">
      <section className="relative overflow-hidden pt-32 pb-16">
        <div className="absolute inset-0 grid-overlay pointer-events-none" />
        <div className="absolute left-[6%] top-20 h-72 w-72 rounded-full bg-[#59529c]/28 blur-3xl" />
        <div className="absolute right-[10%] top-28 h-72 w-72 rounded-full bg-[#debeef]/10 blur-3xl" />

        <div className="relative mx-auto max-w-[1100px] px-6 md:px-12">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[rgba(222,190,239,0.75)] transition hover:text-white"
          >
            <span aria-hidden>←</span>
            Back to Blog
          </Link>

          <div className="mt-8">
            <div className="mb-5 flex flex-wrap gap-3 text-[11px] uppercase tracking-[0.18em] text-[rgba(222,190,239,0.56)]">
              <span>{post.category}</span>
              <span>{post.readTime}</span>
              <span>
                {post.publishedAt
                  ? new Date(post.publishedAt).toLocaleDateString('en-MY', { day: 'numeric', month: 'long', year: 'numeric' })
                  : 'Draft'}
              </span>
            </div>
            <h1 className="max-w-4xl font-display text-[clamp(2.6rem,5vw,4.5rem)] font-bold leading-[1.03] tracking-tight">
              {post.title}
            </h1>
            <p className="mt-6 max-w-3xl text-lg leading-8 text-[rgba(250,223,210,0.74)]">{post.excerpt}</p>
          </div>
        </div>
      </section>

      <section className="pb-16">
        <div className="mx-auto max-w-[1100px] px-6 md:px-12">
          <div className="relative aspect-[16/9] overflow-hidden rounded-3xl border border-[rgba(222,190,239,0.12)] shadow-[0_40px_80px_rgba(0,0,0,0.45)]">
            <Image
              src={post.image}
              alt={post.title}
              fill
              className="object-cover"
              sizes="(max-width: 1200px) 100vw, 1100px"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0d0b20]/55 via-transparent to-transparent" />
          </div>
        </div>
      </section>

      <section className="pb-24">
        <div className="mx-auto grid max-w-[1100px] gap-12 px-6 md:px-12 lg:grid-cols-[0.72fr_0.28fr]">
          <article>
            <div className="rounded-[28px] border border-[rgba(222,190,239,0.1)] bg-[rgba(255,255,255,0.03)] p-8 md:p-10">
              <p className="text-base leading-8 text-[rgba(250,223,210,0.78)]">{post.intro}</p>

              <div className="mt-10 space-y-10">
                {post.sections.map((section) => (
                  <section key={section.heading}>
                    <h2 className="font-display text-3xl font-bold text-white">{section.heading}</h2>
                    <div className="mt-5 space-y-5">
                      {section.paragraphs.map((paragraph) => (
                        <p key={paragraph} className="text-base leading-8 text-[rgba(222,190,239,0.74)]">
                          {paragraph}
                        </p>
                      ))}
                    </div>
                  </section>
                ))}
              </div>
            </div>
          </article>

          <aside className="space-y-5">
            <div className="rounded-[24px] border border-[rgba(222,190,239,0.1)] bg-[rgba(255,255,255,0.03)] p-6">
              <p className="text-xs uppercase tracking-[0.18em] text-[rgba(222,190,239,0.52)]">Written by</p>
              <p className="mt-3 font-display text-2xl text-white">{post.author}</p>
              <p className="mt-3 text-sm leading-7 text-[rgba(222,190,239,0.68)]">
                Notes from the VibrantAd team on strategy, content, websites, and operational clarity for growing brands.
              </p>
            </div>

            <div className="rounded-[24px] border border-[rgba(222,190,239,0.1)] bg-[linear-gradient(135deg,rgba(222,190,239,0.12),rgba(89,82,156,0.12))] p-6">
              <p className="text-xs uppercase tracking-[0.18em] text-[rgba(255,255,255,0.62)]">Need help with this?</p>
              <p className="mt-3 font-display text-2xl text-white">Let&rsquo;s turn the idea into a working plan.</p>
              <Link
                href="/contact"
                className="mt-6 inline-flex rounded-full bg-[#0d0b20] px-5 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5"
              >
                Talk to Our Team
              </Link>
            </div>

            {relatedPosts.map((item) => (
              <Link
                key={item.slug}
                href={`/blog/${item.slug}`}
                className="block rounded-[24px] border border-[rgba(222,190,239,0.1)] bg-[rgba(255,255,255,0.03)] p-6 transition hover:-translate-y-1 hover:border-[rgba(222,190,239,0.22)]"
              >
                <p className="text-[11px] uppercase tracking-[0.18em] text-[rgba(222,190,239,0.52)]">{item.category}</p>
                <h3 className="mt-3 font-display text-2xl text-white">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-[rgba(222,190,239,0.68)]">{item.excerpt}</p>
              </Link>
            ))}
          </aside>
        </div>
      </section>
    </div>
  )
}
