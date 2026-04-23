import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { services } from '@/data/services'

export const metadata: Metadata = {
  title: 'Digital Marketing Services Malaysia | VibrantAd',
  description:
    'Explore VibrantAd services across social media, AI automation, web development, video, SEO, and digital marketing in Malaysia.',
}

const PHOTOS = {
  hero: '/stock/about-collaboration.jpg',
  planning: '/stock/services-planning.jpg',
  creative: '/stock/services-creative.jpg',
}

const summaryStats = [
  { value: '6', label: 'core service pillars' },
  { value: 'End-to-end', label: 'from strategy to execution' },
  { value: 'SEO-ready', label: 'service pages and growth paths' },
]

export default function ServicesPage() {
  return (
    <div className="bg-[#0d0b20] text-white">
      <section className="relative min-h-screen overflow-hidden pt-28 pb-16">
        <div className="absolute inset-0 grid-overlay pointer-events-none" />
        <div className="absolute top-1/3 left-1/4 h-[600px] w-[600px] rounded-full bg-[#59529c] opacity-[0.13] blur-[130px] pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 h-[350px] w-[350px] rounded-full bg-[#debeef] opacity-[0.07] blur-[90px] pointer-events-none" />

        <div className="relative mx-auto w-full max-w-[1440px] px-6 md:px-12 xl:px-24">
          <div className="grid items-center gap-12 xl:gap-20 lg:grid-cols-2">
            <div>
              <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-[rgba(222,190,239,0.2)] bg-[rgba(222,190,239,0.05)] px-4 py-2">
                <span className="h-2 w-2 rounded-full bg-[#4ade80] animate-pulse" />
                <span className="text-xs font-semibold uppercase tracking-[0.1em] text-[#debeef]">
                  What We Do
                </span>
              </div>

              <h1 className="mb-6 font-display text-[clamp(2.8rem,5vw,4.7rem)] font-bold leading-[1.02] tracking-tight">
                One partner for creative,
                <br />
                performance, and digital
                <span className="gradient-text"> execution.</span>
              </h1>

              <p className="mb-10 max-w-[520px] text-lg leading-relaxed text-[rgba(250,223,210,0.72)]">
                We help brands move from scattered effort to a clearer operating system. Each service is strong on its
                own, but even better when it works as part of a larger growth plan.
              </p>

              <div className="mb-12 flex flex-wrap gap-3">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#fadfd2] via-[#debeef] to-[#9b8fc0] px-7 py-3.5 text-sm font-semibold text-[#0d0b20] shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:opacity-90"
                >
                  Get a Proposal
                </Link>
                <Link
                  href="/works"
                  className="inline-flex items-center gap-2 rounded-full border border-[rgba(222,190,239,0.18)] px-7 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:border-[rgba(222,190,239,0.35)] hover:bg-[rgba(222,190,239,0.05)]"
                >
                  View Our Work
                </Link>
              </div>

              <div className="grid max-w-[560px] gap-4 sm:grid-cols-3">
                {summaryStats.map((item) => (
                  <div
                    key={item.label}
                    className="rounded-2xl border border-[rgba(222,190,239,0.08)] bg-[rgba(255,255,255,0.03)] p-4"
                  >
                    <p className="font-display text-2xl font-bold text-white">{item.value}</p>
                    <p className="mt-1 text-[11px] uppercase tracking-[0.16em] text-[rgba(222,190,239,0.48)]">
                      {item.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative flex justify-center">
              <div className="relative w-full max-w-[500px]">
                <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-[rgba(222,190,239,0.12)] shadow-[0_40px_100px_rgba(0,0,0,0.6)]">
                  <Image
                    src={PHOTOS.hero}
                    alt="Creative and strategy team in workshop"
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 500px"
                    priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0d0b20] via-[#0d0b20]/20 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <p className="mb-1 text-xs uppercase tracking-widest text-[rgba(222,190,239,0.55)]">Service Stack</p>
                    <p className="text-lg font-semibold text-white">
                      Strategy, content, web,
                      <br />
                      <span className="gradient-text">automation, and growth ops</span>
                    </p>
                  </div>
                </div>

                <div className="absolute -top-5 -left-8 w-[165px] rounded-2xl border border-[rgba(222,190,239,0.15)] bg-[#1c1a38]/95 p-4 shadow-2xl backdrop-blur-xl">
                  <p className="text-[10px] text-[rgba(222,190,239,0.55)]">Most requested</p>
                  <p className="mt-1 text-xl font-bold text-white">Web + Social</p>
                  <p className="text-[10px] text-[#4ade80]">for launch-focused brands</p>
                </div>

                <div
                  className="absolute -bottom-5 -right-6 w-[175px] rounded-2xl border border-[rgba(222,190,239,0.15)] bg-[#1c1a38]/95 p-4 shadow-2xl"
                  style={{ animation: 'float 6s ease-in-out 1s infinite' }}
                >
                  <p className="text-[10px] text-[rgba(222,190,239,0.55)]">Built for</p>
                  <p className="mt-1 text-xl font-bold text-white">Growth clarity</p>
                  <p className="text-[10px] text-[#f59e0b]">not channel chaos</p>
                </div>

                <div className="absolute inset-0 -z-10 rounded-full bg-[#59529c] opacity-20 blur-[70px] scale-75" />
              </div>
            </div>
          </div>
        </div>

        <div className="absolute bottom-10 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 opacity-30">
          <div className="h-10 w-px animate-pulse bg-gradient-to-b from-transparent via-[#debeef] to-transparent" />
          <span className="text-[9px] uppercase tracking-[0.25em] text-[#debeef]">Scroll</span>
        </div>
      </section>

      <div className="border-y border-[rgba(222,190,239,0.07)] py-8">
        <div className="mx-auto flex max-w-[1440px] flex-wrap justify-center gap-x-14 gap-y-6 px-6 text-center md:px-12 xl:px-24">
          {services.map((service) => (
            <span
              key={service.slug}
              className="font-display text-sm font-bold tracking-wide text-[rgba(222,190,239,0.28)] transition-colors duration-300 hover:text-[rgba(222,190,239,0.6)]"
            >
              {service.shortTitle}
            </span>
          ))}
        </div>
      </div>

      <section className="py-20 md:py-32">
        <div className="mx-auto max-w-[1440px] px-6 md:px-12 xl:px-24">
          <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <div className="mb-4 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.1em] text-[#debeef]">
                <span className="h-px w-5 bg-[#debeef]" />
                Service Overview
              </div>
              <h2 className="font-display text-4xl font-bold tracking-tight md:text-5xl">
                Everything you need to
                <br />
                <span className="gradient-text">move with more confidence</span>
              </h2>
            </div>
            <p className="max-w-xl text-sm leading-7 text-[rgba(222,190,239,0.62)]">
              We design these service lines to work individually or as a connected system, depending on where your team
              needs the most support.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {services.map((service) => (
              <article
                key={service.slug}
                className="service-card group relative flex h-full flex-col overflow-hidden rounded-3xl border border-[rgba(222,190,239,0.08)] bg-[#16142e] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[rgba(222,190,239,0.18)]"
              >
                <div
                  className="absolute right-0 top-0 h-32 w-32 rounded-full opacity-[0.08] blur-2xl transition-opacity duration-300 group-hover:opacity-[0.14]"
                  style={{ backgroundColor: service.accent }}
                />
                <div
                  className="relative mb-5 flex h-12 w-12 items-center justify-center rounded-xl text-sm font-bold text-white"
                  style={{ backgroundColor: `${service.accent}22`, border: `1px solid ${service.accent}55` }}
                >
                  {service.shortTitle
                    .split(' ')
                    .map((part) => part[0])
                    .join('')
                    .slice(0, 2)}
                </div>
                <h3 className="relative font-display text-2xl text-white">{service.title}</h3>
                <p className="relative mt-4 flex-1 text-sm leading-7 text-[rgba(222,190,239,0.62)]">{service.summary}</p>
                <ul className="relative mt-6 space-y-3">
                  {service.deliverables.slice(0, 3).map((item) => (
                    <li key={item} className="flex gap-3 text-sm text-[rgba(250,223,210,0.78)]">
                      <span className="mt-1.5 h-2 w-2 flex-shrink-0 rounded-full" style={{ backgroundColor: service.accent }} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <div className="relative mt-8 flex flex-wrap gap-3">
                  <Link
                    href={`/services/${service.slug}`}
                    className="inline-flex items-center rounded-full bg-white px-5 py-3 text-sm font-semibold text-[#0d0b20] transition hover:-translate-y-0.5"
                  >
                    View Details
                  </Link>
                  <Link
                    href="/contact"
                    className="inline-flex items-center rounded-full border border-[rgba(222,190,239,0.16)] px-5 py-3 text-sm font-semibold text-white transition hover:border-[rgba(222,190,239,0.36)] hover:bg-[rgba(222,190,239,0.06)]"
                  >
                    Get Proposal
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#100e26] py-20 md:py-32">
        <div className="mx-auto max-w-[1440px] px-6 md:px-12 xl:px-24">
          <div className="grid items-center gap-10 lg:grid-cols-[0.95fr_1.05fr] xl:gap-16">
            <div className="relative">
              <div className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-[0_35px_80px_rgba(0,0,0,0.45)]">
                <Image
                  src={PHOTOS.planning}
                  alt="Planning session with service strategy"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-[#0d0b20]/60 via-transparent to-[#59529c]/20" />
              </div>
              <div className="absolute -bottom-6 -right-6 rounded-2xl border border-[rgba(222,190,239,0.15)] bg-[#16142e] px-6 py-5 shadow-2xl">
                <p className="text-xs uppercase tracking-widest text-[rgba(222,190,239,0.45)]">How we scope</p>
                <p className="mt-2 max-w-[220px] text-sm leading-6 text-white">
                  Start with the highest-leverage problem, then build outward with clarity.
                </p>
              </div>
            </div>

            <div>
              <div className="mb-4 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.1em] text-[#debeef]">
                <span className="h-px w-5 bg-[#debeef]" />
                How We Work
              </div>
              <h2 className="mb-6 font-display text-4xl font-bold tracking-tight md:text-5xl">
                Services that behave like one connected growth system.
              </h2>
              <p className="mb-6 leading-8 text-[rgba(250,223,210,0.7)]">
                We do not treat channels like isolated checklists. The best outcomes usually happen when messaging,
                creative, landing experience, and delivery process are supporting the same objective.
              </p>
              <p className="mb-10 leading-8 text-[rgba(250,223,210,0.7)]">
                That is why our service planning starts with business goals first, then works backward into the right
                combination of content, web, search, automation, or campaign execution.
              </p>

              <div className="grid gap-4 md:grid-cols-3">
                {[
                  {
                    title: 'Prioritize',
                    text: 'Find the highest-leverage bottleneck first instead of fixing everything at once.',
                  },
                  {
                    title: 'Integrate',
                    text: 'Connect creative, media, and web experience so the journey feels coherent.',
                  },
                  {
                    title: 'Refine',
                    text: 'Use feedback and performance signals to improve the next cycle with less guesswork.',
                  },
                ].map((item) => (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-[rgba(222,190,239,0.08)] bg-[rgba(255,255,255,0.03)] p-5"
                  >
                    <h3 className="font-display text-2xl text-white">{item.title}</h3>
                    <p className="mt-3 text-sm leading-7 text-[rgba(222,190,239,0.62)]">{item.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-32">
        <div className="mx-auto max-w-[1440px] px-6 md:px-12 xl:px-24">
          <div className="grid items-center gap-10 lg:grid-cols-2 xl:gap-16">
            <div>
              <div className="mb-4 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.1em] text-[#debeef]">
                <span className="h-px w-5 bg-[#debeef]" />
                Fit & Focus
              </div>
              <h2 className="mb-6 font-display text-4xl font-bold tracking-tight md:text-5xl">
                Best for brands that want sharper delivery, not just more activity.
              </h2>
              <p className="mb-10 max-w-[540px] leading-8 text-[rgba(250,223,210,0.7)]">
                We work especially well with businesses preparing for a launch, refreshing an outdated digital presence,
                or trying to connect marketing execution with a more polished web and brand experience.
              </p>

              <div className="space-y-4">
                {[
                  'You need a stronger website to support campaign traffic and brand trust.',
                  'Your team has ideas but not enough bandwidth to execute them cleanly.',
                  'You want social, search, content, and creative to feel more coordinated.',
                  'You need help deciding what to prioritize instead of doing everything at once.',
                ].map((item) => (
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

            <div className="relative">
              <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-[rgba(222,190,239,0.12)] shadow-[0_40px_80px_rgba(0,0,0,0.5)]">
                <Image
                  src={PHOTOS.creative}
                  alt="Creative studio team discussing campaign assets"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-[#0d0b20]/60 via-transparent to-[#59529c]/10" />
              </div>
              <div className="absolute -left-5 top-8 rounded-2xl border border-[rgba(222,190,239,0.15)] bg-[#1c1a38]/95 p-4 shadow-2xl backdrop-blur-xl">
                <p className="text-[10px] text-[rgba(222,190,239,0.55)]">Typical starting point</p>
                <p className="mt-1 text-xl font-bold text-white">Website + campaign support</p>
              </div>
              <div className="absolute -bottom-5 right-6 rounded-2xl border border-[rgba(222,190,239,0.15)] bg-[#1c1a38]/95 p-4 shadow-2xl backdrop-blur-xl">
                <p className="text-[10px] text-[rgba(222,190,239,0.55)]">Engagement style</p>
                <p className="mt-1 text-xl font-bold text-white">Practical, tailored, collaborative</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 pb-24 md:px-12 xl:px-24">
        <div className="mx-auto max-w-[1440px]">
          <div className="relative overflow-hidden rounded-3xl border border-[rgba(222,190,239,0.12)] bg-[#16142e] p-12 md:p-20">
            <div className="absolute left-1/2 top-1/2 h-[300px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#59529c] opacity-20 blur-[90px] pointer-events-none" />
            <div className="absolute -right-10 -top-10 h-56 w-56 rounded-full border border-[rgba(222,190,239,0.06)] pointer-events-none" />
            <div className="relative text-center">
              <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-[rgba(222,190,239,0.45)]">
                Ready To Start?
              </p>
              <h2 className="mx-auto mb-5 max-w-3xl font-display text-4xl font-bold leading-tight md:text-5xl">
                Tell us what you are building, and we will help shape the right service mix.
              </h2>
              <p className="mx-auto mb-10 max-w-2xl leading-8 text-[rgba(250,223,210,0.72)]">
                If you are not sure which service comes first, that is fine. We can help you prioritize the next move
                without overcomplicating the starting point.
              </p>
              <div className="flex flex-wrap justify-center gap-3">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#fadfd2] via-[#debeef] to-[#9b8fc0] px-7 py-3.5 text-sm font-semibold text-[#0d0b20] shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:opacity-90"
                >
                  Talk to Our Team
                </Link>
                <Link
                  href="/works"
                  className="inline-flex items-center gap-2 rounded-full border border-[rgba(222,190,239,0.18)] px-7 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:border-[rgba(222,190,239,0.35)] hover:bg-[rgba(222,190,239,0.05)]"
                >
                  See Portfolio Examples
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
