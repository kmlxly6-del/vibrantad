import type { Metadata } from 'next'
import Link from 'next/link'
import { works } from '@/data/works'

export const metadata: Metadata = {
  title: 'Showcase Library | VibrantAd PDF & Media Previews',
  description:
    'Preview VibrantAd showcase decks, media assets, and campaign presentation materials across social, web, and video projects.',
}

const showcaseAssets = works.flatMap((work) =>
  work.gallery.map((asset) => ({
    ...asset,
    workTitle: work.title,
    workSlug: work.slug,
    accent: work.accent,
    category: work.category,
  }))
)

const formatNotes = [
  {
    title: 'PDF decks',
    description:
      'Presentation-ready summaries used for stakeholders, internal reviews, and launch recaps.',
  },
  {
    title: 'Media exports',
    description:
      'Campaign visuals, short-form edits, and presentation assets adapted for live use across channels.',
  },
  {
    title: 'Planning boards',
    description:
      'Support materials that help teams understand strategy, messaging, and rollout logic behind the work.',
  },
]

export default function ShowcasePage() {
  return (
    <div className="bg-[#0d0b20] text-white">
      <section className="relative overflow-hidden pt-32 pb-20">
        <div className="absolute inset-0 grid-overlay pointer-events-none" />
        <div className="absolute left-[6%] top-16 h-72 w-72 rounded-full bg-[#59529c]/28 blur-3xl" />
        <div className="absolute right-[12%] top-28 h-72 w-72 rounded-full bg-[#fadfd2]/10 blur-3xl" />

        <div className="relative mx-auto max-w-[1280px] px-6 md:px-12 xl:px-20">
          <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
            <div>
              <div className="mb-6 inline-flex rounded-full border border-[rgba(222,190,239,0.18)] bg-[rgba(222,190,239,0.06)] px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#debeef]">
                Showcase
              </div>
              <h1 className="max-w-4xl font-display text-[clamp(2.7rem,6vw,5.1rem)] font-bold leading-[0.98] tracking-tight">
                Preview the decks, reports, and media that travel with the work.
              </h1>
              <p className="mt-6 max-w-2xl text-base leading-8 text-[rgba(250,223,210,0.76)] md:text-lg">
                This page is a showcase library, not a full public download center. It gives a clearer sense of the
                presentation and media materials we typically prepare alongside campaigns, websites, and launch projects.
              </p>
            </div>

            <div className="rounded-[30px] border border-[rgba(222,190,239,0.12)] bg-[rgba(255,255,255,0.03)] p-8">
              <p className="text-xs uppercase tracking-[0.18em] text-[rgba(222,190,239,0.52)]">Available Formats</p>
              <div className="mt-6 space-y-4">
                {formatNotes.map((item) => (
                  <article
                    key={item.title}
                    className="rounded-[22px] border border-[rgba(222,190,239,0.08)] bg-[rgba(255,255,255,0.03)] p-5"
                  >
                    <h2 className="font-display text-2xl text-white">{item.title}</h2>
                    <p className="mt-3 text-sm leading-7 text-[rgba(222,190,239,0.72)]">{item.description}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="pb-16">
        <div className="mx-auto max-w-[1280px] px-6 md:px-12 xl:px-20">
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {showcaseAssets.map((asset) => (
              <article
                key={`${asset.workSlug}-${asset.title}`}
                className="rounded-[28px] border border-[rgba(222,190,239,0.12)] bg-[rgba(255,255,255,0.03)] p-6"
              >
                <div
                  className="mb-5 h-3 w-16 rounded-full"
                  style={{ backgroundColor: asset.accent }}
                />
                <div className="flex items-center justify-between gap-4">
                  <span className="text-[11px] uppercase tracking-[0.18em] text-[rgba(222,190,239,0.52)]">
                    {asset.category}
                  </span>
                  <span className="text-[11px] uppercase tracking-[0.18em] text-[rgba(222,190,239,0.52)]">
                    {asset.type}
                  </span>
                </div>
                <h2 className="mt-4 font-display text-2xl text-white">{asset.title}</h2>
                <p className="mt-3 text-sm leading-7 text-[rgba(222,190,239,0.72)]">{asset.description}</p>
                <div className="mt-5 rounded-2xl border border-[rgba(222,190,239,0.08)] bg-[rgba(255,255,255,0.025)] p-4">
                  <p className="text-[11px] uppercase tracking-[0.18em] text-[rgba(222,190,239,0.5)]">From case study</p>
                  <p className="mt-2 text-sm font-semibold text-white">{asset.workTitle}</p>
                </div>
                <Link
                  href={`/works/${asset.workSlug}`}
                  className="mt-6 inline-flex items-center rounded-full border border-[rgba(222,190,239,0.16)] px-4 py-2.5 text-sm font-semibold text-white transition hover:border-[rgba(222,190,239,0.36)] hover:bg-[rgba(222,190,239,0.06)]"
                >
                  View Case Study
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-24">
        <div className="mx-auto max-w-[1280px] px-6 md:px-12 xl:px-20">
          <div className="rounded-[34px] border border-[rgba(222,190,239,0.12)] bg-[linear-gradient(135deg,rgba(222,190,239,0.12),rgba(89,82,156,0.12))] px-8 py-10 md:px-12 md:py-14">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#fadfd2]">Need The Full Deck?</p>
            <h2 className="mt-4 max-w-3xl font-display text-4xl leading-tight text-white">
              We can share a more tailored PDF or media walkthrough based on the kind of project you&rsquo;re planning.
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-8 text-[rgba(255,255,255,0.8)]">
              If you want to review relevant references before a proposal call, tell us your industry and scope. We can point you to the most useful examples instead of sending a generic pack.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/contact"
                className="inline-flex items-center rounded-full bg-[#0d0b20] px-5 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5"
              >
                Request A Custom Deck
              </Link>
              <Link
                href="/works"
                className="inline-flex items-center rounded-full border border-[rgba(255,255,255,0.2)] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[rgba(255,255,255,0.08)]"
              >
                Browse All Works
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
