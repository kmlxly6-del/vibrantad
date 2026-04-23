import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getWorkBySlug, workSlugs, works } from '@/data/works'

type WorkPageProps = {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return workSlugs.map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: WorkPageProps): Promise<Metadata> {
  const { slug } = await params
  const work = getWorkBySlug(slug)

  if (!work) {
    return {
      title: 'Case Study Not Found | VibrantAd',
    }
  }

  return {
    title: work.seoTitle,
    description: work.seoDescription,
  }
}

export default async function WorkDetailPage({ params }: WorkPageProps) {
  const { slug } = await params
  const work = getWorkBySlug(slug)

  if (!work) {
    notFound()
  }

  const relatedWorks = works.filter((item) => item.slug !== work.slug).slice(0, 3)

  return (
    <div className="bg-[#0d0b20] text-white">
      <section className="relative overflow-hidden pt-32 pb-20">
        <div className="absolute inset-0 grid-overlay pointer-events-none" />
        <div
          className="absolute left-[8%] top-20 h-72 w-72 rounded-full blur-3xl"
          style={{ backgroundColor: `${work.accent}26` }}
        />
        <div className="absolute right-[10%] bottom-12 h-72 w-72 rounded-full bg-[#debeef]/10 blur-3xl" />

        <div className="relative mx-auto max-w-[1280px] px-6 md:px-12 xl:px-20">
          <Link
            href="/works"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[rgba(222,190,239,0.75)] transition hover:text-white"
          >
            <span aria-hidden>←</span>
            Back to Works
          </Link>

          <div className="mt-8 grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
            <div>
              <div
                className="mb-6 inline-flex rounded-full border px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em]"
                style={{
                  color: work.accent,
                  borderColor: `${work.accent}55`,
                  backgroundColor: `${work.accent}12`,
                }}
              >
                {work.category} Case Study
              </div>
              <h1 className="max-w-4xl font-display text-[clamp(2.6rem,6vw,5.1rem)] font-bold leading-[0.98] tracking-tight">
                {work.title}
              </h1>
              <p className="mt-6 max-w-2xl text-base leading-8 text-[rgba(250,223,210,0.76)] md:text-lg">
                {work.summary}
              </p>
            </div>

            <div className="rounded-[30px] border border-[rgba(222,190,239,0.12)] bg-[rgba(255,255,255,0.03)] p-8">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <p className="text-xs uppercase tracking-[0.18em] text-[rgba(222,190,239,0.5)]">Client</p>
                  <p className="mt-2 text-lg font-semibold text-white">{work.client}</p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.18em] text-[rgba(222,190,239,0.5)]">Industry</p>
                  <p className="mt-2 text-lg font-semibold text-white">{work.industry}</p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.18em] text-[rgba(222,190,239,0.5)]">Location</p>
                  <p className="mt-2 text-lg font-semibold text-white">{work.location}</p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.18em] text-[rgba(222,190,239,0.5)]">Year</p>
                  <p className="mt-2 text-lg font-semibold text-white">{work.year}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {work.metrics.map((metric) => (
              <div
                key={metric.label}
                className="rounded-[24px] border border-[rgba(222,190,239,0.12)] bg-[rgba(255,255,255,0.03)] p-6"
              >
                <div className="font-display text-4xl text-white">{metric.value}</div>
                <p className="mt-2 text-xs uppercase tracking-[0.18em] text-[rgba(222,190,239,0.52)]">{metric.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-16">
        <div className="mx-auto grid max-w-[1280px] gap-8 px-6 md:px-12 xl:grid-cols-[0.95fr_1.05fr] xl:px-20">
          <article className="rounded-[30px] border border-[rgba(222,190,239,0.12)] bg-[rgba(255,255,255,0.03)] p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#debeef]">Challenge</p>
            <p className="mt-5 text-base leading-8 text-[rgba(250,223,210,0.78)]">{work.challenge}</p>
          </article>

          <article className="rounded-[30px] border border-[rgba(222,190,239,0.12)] bg-[linear-gradient(180deg,rgba(89,82,156,0.14),rgba(255,255,255,0.03))] p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#debeef]">Approach</p>
            <p className="mt-5 text-base leading-8 text-[rgba(250,223,210,0.78)]">{work.solution}</p>
          </article>
        </div>
      </section>

      <section className="pb-16">
        <div className="mx-auto grid max-w-[1280px] gap-8 px-6 md:px-12 xl:grid-cols-[0.9fr_1.1fr] xl:px-20">
          <article className="rounded-[30px] border border-[rgba(222,190,239,0.12)] bg-[rgba(255,255,255,0.03)] p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#debeef]">Deliverables</p>
            <ul className="mt-6 space-y-4">
              {work.deliverables.map((item) => (
                <li key={item} className="flex gap-3 text-sm leading-7 text-[rgba(250,223,210,0.8)]">
                  <span className="mt-2 h-2 w-2 flex-shrink-0 rounded-full" style={{ backgroundColor: work.accent }} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </article>

          <article className="rounded-[30px] border border-[rgba(222,190,239,0.12)] bg-[rgba(255,255,255,0.03)] p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#debeef]">Results</p>
            <div className="mt-6 grid gap-4">
              {work.results.map((result) => (
                <div
                  key={result}
                  className="rounded-[22px] border border-[rgba(222,190,239,0.08)] bg-[rgba(255,255,255,0.025)] p-5"
                >
                  <p className="text-sm leading-7 text-white">{result}</p>
                </div>
              ))}
            </div>
          </article>
        </div>
      </section>

      <section className="pb-16">
        <div className="mx-auto max-w-[1280px] px-6 md:px-12 xl:px-20">
          <div className="rounded-[32px] border border-[rgba(222,190,239,0.12)] bg-[rgba(255,255,255,0.03)] p-8 md:p-10">
            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#debeef]">Timeline</p>
                <h2 className="mt-3 font-display text-4xl text-white">How the work moved</h2>
              </div>
              <p className="max-w-xl text-sm leading-7 text-[rgba(222,190,239,0.7)]">
                The exact scope changes by client, but this captures the rhythm we used to keep strategy, production, and rollout aligned.
              </p>
            </div>

            <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
              {work.timeline.map((item, index) => (
                <article
                  key={item}
                  className="rounded-[24px] border border-[rgba(222,190,239,0.08)] bg-[rgba(255,255,255,0.025)] p-5"
                >
                  <div
                    className="mb-5 inline-flex h-10 w-10 items-center justify-center rounded-2xl text-sm font-bold text-white"
                    style={{ backgroundColor: `${work.accent}22`, border: `1px solid ${work.accent}55` }}
                  >
                    0{index + 1}
                  </div>
                  <p className="text-sm leading-7 text-[rgba(250,223,210,0.8)]">{item}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="pb-24">
        <div className="mx-auto max-w-[1280px] px-6 md:px-12 xl:px-20">
          <div className="grid gap-8 xl:grid-cols-[0.95fr_1.05fr]">
            <div className="rounded-[32px] border border-[rgba(222,190,239,0.12)] bg-[linear-gradient(135deg,rgba(222,190,239,0.12),rgba(89,82,156,0.12))] p-8 md:p-10">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#fadfd2]">Asset Showcase</p>
              <h2 className="mt-4 font-display text-4xl leading-tight text-white">
                A preview of the decks, reports, and media used in this case.
              </h2>
              <p className="mt-5 text-base leading-8 text-[rgba(255,255,255,0.8)]">
                This project included presentation-ready materials alongside campaign or build output, making it easier for teams to review, share, and reuse the work internally.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/showcase"
                  className="inline-flex items-center rounded-full bg-[#0d0b20] px-5 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5"
                >
                  Open Showcase Library
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center rounded-full border border-[rgba(255,255,255,0.22)] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[rgba(255,255,255,0.08)]"
                >
                  Request Similar Project
                </Link>
              </div>
            </div>

            <div className="grid gap-5 md:grid-cols-3">
              {work.gallery.map((item) => (
                <article
                  key={item.title}
                  className="rounded-[26px] border border-[rgba(222,190,239,0.12)] bg-[rgba(255,255,255,0.03)] p-6"
                >
                  <div
                    className="mb-5 h-3 w-14 rounded-full"
                    style={{ backgroundColor: work.accent }}
                  />
                  <p className="text-[11px] uppercase tracking-[0.18em] text-[rgba(222,190,239,0.52)]">{item.type}</p>
                  <h3 className="mt-3 font-display text-2xl text-white">{item.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-[rgba(222,190,239,0.7)]">{item.description}</p>
                </article>
              ))}
            </div>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {relatedWorks.map((item) => (
              <Link
                key={item.slug}
                href={`/works/${item.slug}`}
                className="rounded-[26px] border border-[rgba(222,190,239,0.12)] bg-[rgba(255,255,255,0.03)] p-6 transition hover:-translate-y-1 hover:border-[rgba(222,190,239,0.24)]"
              >
                <div
                  className="mb-5 h-3 w-14 rounded-full"
                  style={{ backgroundColor: item.accent }}
                />
                <p className="text-[11px] uppercase tracking-[0.18em] text-[rgba(222,190,239,0.52)]">{item.category}</p>
                <h3 className="mt-3 font-display text-2xl text-white">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-[rgba(222,190,239,0.7)]">{item.summary}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
