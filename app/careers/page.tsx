import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Careers at VibrantAd | Join Our Team',
  description:
    'Explore open roles at VibrantAd across strategy, creative, SEO, video, and web development in Malaysia.',
}

const PHOTOS = {
  hero: '/stock/careers-hero.jpg',
  office: '/stock/careers-office.jpg',
}

const openings = [
  {
    title: 'Social Media Strategist',
    type: 'Full-time',
    location: 'Kota Damansara, PJ',
    summary: 'Own content direction, campaign rhythms, and audience growth planning across key brand accounts.',
  },
  {
    title: 'Graphic Designer',
    type: 'Full-time',
    location: 'Kota Damansara, PJ',
    summary: 'Create campaign visuals, social assets, and branded systems that feel polished and platform-ready.',
  },
  {
    title: 'Content Creator (Video)',
    type: 'Full-time',
    location: 'Hybrid',
    summary: 'Plan, shoot, and edit short-form videos that support launches, campaigns, and recurring content series.',
  },
  {
    title: 'SEO Specialist',
    type: 'Full-time',
    location: 'Kota Damansara, PJ',
    summary: 'Improve search visibility through keyword strategy, on-page recommendations, and content direction.',
  },
  {
    title: 'Web Developer (Next.js)',
    type: 'Full-time',
    location: 'Remote',
    summary: 'Build and refine marketing websites that balance speed, UX quality, and scalable implementation.',
  },
]

const perks = [
  'Cross-functional project exposure across strategy, creative, web, and automation',
  'A team culture that values taste, pace, and clear communication',
  'Opportunities to contribute ideas early instead of just executing tickets',
]

export default function CareersPage() {
  return (
    <div className="bg-[#0d0b20] text-white">
      <section className="relative min-h-screen overflow-hidden pt-28 pb-16">
        <div className="absolute inset-0 grid-overlay pointer-events-none" />
        <div className="absolute top-1/3 left-1/4 h-[560px] w-[560px] rounded-full bg-[#59529c] opacity-[0.13] blur-[130px] pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 h-[340px] w-[340px] rounded-full bg-[#debeef] opacity-[0.07] blur-[90px] pointer-events-none" />

        <div className="relative mx-auto w-full max-w-[1440px] px-6 md:px-12 xl:px-24">
          <div className="grid items-center gap-12 xl:gap-20 lg:grid-cols-2">
            <div>
              <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-[rgba(222,190,239,0.2)] bg-[rgba(222,190,239,0.05)] px-4 py-2">
                <span className="h-2 w-2 rounded-full bg-[#4ade80] animate-pulse" />
                <span className="text-xs font-semibold uppercase tracking-[0.1em] text-[#debeef]">Careers</span>
              </div>

              <h1 className="mb-6 font-display text-[clamp(2.8rem,5vw,4.7rem)] font-bold leading-[1.02] tracking-tight">
                Build digital work
                <br />
                that actually helps
                <span className="gradient-text"> brands move.</span>
              </h1>

              <p className="mb-10 max-w-[520px] text-lg leading-relaxed text-[rgba(250,223,210,0.72)]">
                We are looking for people who care about quality, collaboration, and making strategy feel real in the
                final output. If that sounds like your kind of pace, we should talk.
              </p>

              <div className="grid max-w-[560px] gap-4 sm:grid-cols-3">
                <div className="rounded-2xl border border-[rgba(222,190,239,0.08)] bg-[rgba(255,255,255,0.03)] p-4">
                  <p className="font-display text-2xl font-bold text-white">{openings.length}</p>
                  <p className="mt-1 text-[11px] uppercase tracking-[0.16em] text-[rgba(222,190,239,0.48)]">open roles</p>
                </div>
                <div className="rounded-2xl border border-[rgba(222,190,239,0.08)] bg-[rgba(255,255,255,0.03)] p-4">
                  <p className="font-display text-2xl font-bold text-white">Hybrid</p>
                  <p className="mt-1 text-[11px] uppercase tracking-[0.16em] text-[rgba(222,190,239,0.48)]">flexible setup</p>
                </div>
                <div className="rounded-2xl border border-[rgba(222,190,239,0.08)] bg-[rgba(255,255,255,0.03)] p-4">
                  <p className="font-display text-2xl font-bold text-white">Cross-team</p>
                  <p className="mt-1 text-[11px] uppercase tracking-[0.16em] text-[rgba(222,190,239,0.48)]">real collaboration</p>
                </div>
              </div>
            </div>

            <div className="relative flex justify-center">
              <div className="relative w-full max-w-[500px]">
                <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-[rgba(222,190,239,0.12)] shadow-[0_40px_100px_rgba(0,0,0,0.6)]">
                  <Image
                    src={PHOTOS.hero}
                    alt="VibrantAd team collaborating in office"
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 500px"
                    priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0d0b20] via-[#0d0b20]/20 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <p className="mb-1 text-xs uppercase tracking-widest text-[rgba(222,190,239,0.55)]">Team Culture</p>
                    <p className="text-lg font-semibold text-white">
                      Small enough to move fast,
                      <br />
                      <span className="gradient-text">strong enough to build serious work</span>
                    </p>
                  </div>
                </div>

                <div className="absolute -top-5 -left-8 w-[160px] rounded-2xl border border-[rgba(222,190,239,0.15)] bg-[#1c1a38]/95 p-4 shadow-2xl backdrop-blur-xl">
                  <p className="text-[10px] text-[rgba(222,190,239,0.55)]">Work style</p>
                  <p className="mt-1 text-xl font-bold text-white">Hands-on</p>
                  <p className="text-[10px] text-[#4ade80]">real ownership from early on</p>
                </div>

                <div
                  className="absolute -bottom-5 -right-6 w-[175px] rounded-2xl border border-[rgba(222,190,239,0.15)] bg-[#1c1a38]/95 p-4 shadow-2xl"
                  style={{ animation: 'float 6s ease-in-out 1s infinite' }}
                >
                  <p className="text-[10px] text-[rgba(222,190,239,0.55)]">Environment</p>
                  <p className="mt-1 text-xl font-bold text-white">Collaborative</p>
                  <p className="text-[10px] text-[#f59e0b]">strategy, creative, and dev together</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#100e26] py-20 md:py-28">
        <div className="mx-auto max-w-[1440px] px-6 md:px-12 xl:px-24">
          <div className="grid items-center gap-10 lg:grid-cols-[0.95fr_1.05fr] xl:gap-16">
            <div className="relative">
              <div className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-[0_35px_80px_rgba(0,0,0,0.45)]">
                <Image
                  src={PHOTOS.office}
                  alt="Office environment at VibrantAd"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-[#0d0b20]/60 via-transparent to-[#59529c]/20" />
              </div>
            </div>

            <div>
              <div className="mb-4 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.1em] text-[#debeef]">
                <span className="h-px w-5 bg-[#debeef]" />
                Why Join Us
              </div>
              <h2 className="mb-6 font-display text-4xl font-bold tracking-tight md:text-5xl">
                A place for people who like making thoughtful work under real conditions.
              </h2>
              <div className="space-y-4">
                {perks.map((item) => (
                  <div
                    key={item}
                    className="flex gap-3 rounded-2xl border border-[rgba(222,190,239,0.08)] bg-[rgba(255,255,255,0.03)] p-5"
                  >
                    <span className="mt-1.5 h-2 w-2 flex-shrink-0 rounded-full bg-[#debeef]" />
                    <p className="text-sm leading-7 text-[rgba(250,223,210,0.78)]">{item}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-32">
        <div className="mx-auto max-w-[1440px] px-6 md:px-12 xl:px-24">
          <div className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <div className="mb-4 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.1em] text-[#debeef]">
                <span className="h-px w-5 bg-[#debeef]" />
                Open Positions
              </div>
              <h2 className="font-display text-4xl font-bold tracking-tight md:text-5xl">Current opportunities</h2>
            </div>
            <p className="max-w-xl text-sm leading-7 text-[rgba(222,190,239,0.62)]">
              If one of these roles feels close to your strengths, we would rather hear from you than wait for a perfect match on paper.
            </p>
          </div>

          <div className="space-y-5">
            {openings.map((opening) => (
              <article
                key={opening.title}
                className="rounded-[28px] border border-[rgba(222,190,239,0.12)] bg-[rgba(255,255,255,0.03)] p-7 transition hover:border-[rgba(222,190,239,0.24)]"
              >
                <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
                  <div className="max-w-3xl">
                    <div className="mb-3 flex flex-wrap gap-3 text-[11px] uppercase tracking-[0.18em] text-[rgba(222,190,239,0.52)]">
                      <span>{opening.type}</span>
                      <span>{opening.location}</span>
                    </div>
                    <h3 className="font-display text-3xl font-bold text-white">{opening.title}</h3>
                    <p className="mt-4 text-sm leading-7 text-[rgba(222,190,239,0.68)]">{opening.summary}</p>
                  </div>
                  <Link
                    href="/contact"
                    className="inline-flex items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#0d0b20] transition hover:-translate-y-0.5"
                  >
                    Apply Now
                  </Link>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-12 rounded-[32px] border border-[rgba(222,190,239,0.12)] bg-[linear-gradient(135deg,rgba(222,190,239,0.12),rgba(89,82,156,0.12))] px-8 py-10 md:px-12 md:py-14">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#fadfd2]">Spontaneous Application</p>
            <h2 className="mt-4 max-w-3xl font-display text-4xl leading-tight text-white">
              Do not see the exact role? Send us your portfolio and tell us where you could add value.
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-8 text-[rgba(255,255,255,0.8)]">
              We review thoughtful applications seriously, especially from people who can show strong taste, clarity of thinking, and a collaborative mindset.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/contact"
                className="inline-flex items-center rounded-full bg-[#0d0b20] px-5 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5"
              >
                Send Application
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
