import type { Metadata } from 'next'
import Link from 'next/link'
import WorksCatalog from '@/components/WorksCatalog'
import { works } from '@/data/works'

export const metadata: Metadata = {
  title: 'Our Works | VibrantAd Case Studies & Portfolio',
  description:
    'Browse VibrantAd portfolio work across social campaigns, website projects, and video case studies in Malaysia.',
}

const highlightStats = [
  { label: 'Case Studies', value: `${works.length}` },
  { label: 'Industries Covered', value: '6+' },
  { label: 'Core Formats', value: 'Social / Web / Video' },
]

export default function WorksPage() {
  return (
    <div className="bg-[#0d0b20] text-white">
      <section className="relative overflow-hidden pt-32 pb-20">
        <div className="absolute inset-0 grid-overlay pointer-events-none" />
        <div className="absolute left-[8%] top-24 h-72 w-72 rounded-full bg-[#59529c]/30 blur-3xl" />
        <div className="absolute right-[10%] top-20 h-72 w-72 rounded-full bg-[#debeef]/10 blur-3xl" />

        <div className="relative mx-auto max-w-[1280px] px-6 md:px-12 xl:px-20">
          <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
            <div>
              <div className="mb-6 inline-flex rounded-full border border-[rgba(222,190,239,0.18)] bg-[rgba(222,190,239,0.06)] px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#debeef]">
                Portfolio
              </div>
              <h1 className="max-w-4xl font-display text-[clamp(2.7rem,6vw,5.3rem)] font-bold leading-[0.98] tracking-tight">
                Work shaped for attention, clarity, and measurable momentum.
              </h1>
              <p className="mt-6 max-w-2xl text-base leading-8 text-[rgba(250,223,210,0.76)] md:text-lg">
                Browse selected work across social, web, and video. Each case study shows how we approached the brief,
                what we built, and the results the client could actually use.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/showcase"
                  className="inline-flex items-center rounded-full bg-gradient-to-r from-[#fadfd2] via-[#debeef] to-[#9b8fc0] px-5 py-3 text-sm font-semibold text-[#0d0b20] transition hover:-translate-y-0.5"
                >
                  Open Showcase Library
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center rounded-full border border-[rgba(222,190,239,0.18)] px-5 py-3 text-sm font-semibold text-white transition hover:border-[rgba(222,190,239,0.36)] hover:bg-[rgba(222,190,239,0.06)]"
                >
                  Start a Project
                </Link>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
              {highlightStats.map((item) => (
                <article
                  key={item.label}
                  className="rounded-[26px] border border-[rgba(222,190,239,0.12)] bg-[rgba(255,255,255,0.03)] p-6"
                >
                  <p className="text-xs uppercase tracking-[0.18em] text-[rgba(222,190,239,0.52)]">{item.label}</p>
                  <p className="mt-3 font-display text-3xl text-white">{item.value}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="pb-24">
        <div className="mx-auto max-w-[1280px] px-6 md:px-12 xl:px-20">
          <WorksCatalog />
        </div>
      </section>
    </div>
  )
}
