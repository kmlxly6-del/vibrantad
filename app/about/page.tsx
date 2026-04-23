import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'About VibrantAd | Creative Digital Agency Malaysia',
  description:
    'Learn about VibrantAd, our team, story, and mission as a creative digital agency helping brands grow across Malaysia.',
}

const PHOTOS = {
  heroTeam: '/stock/about-hero-team.jpg',
  strategySession: '/stock/about-strategy.jpg',
  collaboration: '/stock/about-collaboration.jpg',
  portrait1: '/stock/avatar-4.jpg',
  portrait2: '/stock/avatar-3.jpg',
  portrait3: '/stock/avatar-2.jpg',
}

const values = [
  {
    title: 'Clarity over noise',
    description:
      'We believe good marketing should make a business easier to understand, not louder for the sake of it.',
  },
  {
    title: 'Creative with accountability',
    description:
      'Ideas matter, but they need real delivery discipline, clean communication, and measurable follow-through.',
  },
  {
    title: 'Built for long-term growth',
    description:
      'We design campaigns, websites, and systems that can keep compounding after the first launch moment.',
  },
]

const team = [
  {
    name: 'Strategy & Growth',
    detail: 'Campaign planning, positioning, and channel prioritization tied to business outcomes.',
  },
  {
    name: 'Creative & Content',
    detail: 'Designers, editors, and content planners shaping visual and narrative consistency.',
  },
  {
    name: 'Web & Technical',
    detail: 'Developers and automation specialists focused on performance, scale, and smooth execution.',
  },
  {
    name: 'Client Success',
    detail: 'Project coordination, response loops, and delivery rhythm that keep momentum high.',
  },
]

const timeline = [
  {
    year: '2019',
    title: 'Started as a nimble creative partner',
    description: 'We began by helping growing brands sharpen their campaigns and social presence.',
  },
  {
    year: '2022',
    title: 'Expanded into web and automation',
    description: 'Clients needed more than marketing support, so we added website and workflow expertise.',
  },
  {
    year: 'Today',
    title: 'Operating as a modern growth studio',
    description: 'We now connect strategy, creative, technology, and execution under one collaborative team.',
  },
]

const stats = [
  { value: '200+', label: 'brands served across Malaysia' },
  { value: '30+', label: 'creative and technical specialists' },
  { value: '500+', label: 'projects and campaigns delivered' },
]

export default function AboutPage() {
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
                <span className="text-xs font-semibold uppercase tracking-[0.1em] text-[#debeef]">
                  About VibrantAd
                </span>
              </div>

              <h1 className="mb-6 font-display text-[clamp(2.8rem,5vw,4.7rem)] font-bold leading-[1.02] tracking-tight">
                We build the kind of
                <br />
                digital work that helps
                <span className="gradient-text"> brands grow up well.</span>
              </h1>

              <p className="mb-10 max-w-[500px] text-lg leading-relaxed text-[rgba(250,223,210,0.72)]">
                VibrantAd is a creative digital agency in Kota Damansara helping businesses connect strategy,
                execution, design, and technology into one clearer growth engine.
              </p>

              <div className="mb-12 flex flex-wrap gap-3">
                <Link
                  href="/services"
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#fadfd2] via-[#debeef] to-[#9b8fc0] px-7 py-3.5 text-sm font-semibold text-[#0d0b20] shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:opacity-90"
                >
                  Explore Services
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-full border border-[rgba(222,190,239,0.18)] px-7 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:border-[rgba(222,190,239,0.35)] hover:bg-[rgba(222,190,239,0.05)]"
                >
                  Start a Project
                </Link>
              </div>

              <div className="flex items-center gap-4">
                <div className="flex -space-x-3">
                  {[PHOTOS.portrait1, PHOTOS.portrait2, PHOTOS.portrait3].map((src, index) => (
                    <div
                      key={index}
                      className="relative h-10 w-10 overflow-hidden rounded-full border-2 border-[#0d0b20]"
                    >
                      <Image src={src} alt="VibrantAd team member" fill className="object-cover" sizes="40px" />
                    </div>
                  ))}
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">Strategy, creative, and technical delivery</p>
                  <p className="text-xs text-[rgba(222,190,239,0.55)]">All working together from kickoff to launch.</p>
                </div>
              </div>
            </div>

            <div className="relative flex justify-center">
              <div className="relative w-full max-w-[500px]">
                <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-[rgba(222,190,239,0.12)] shadow-[0_40px_100px_rgba(0,0,0,0.6)]">
                  <Image
                    src={PHOTOS.heroTeam}
                    alt="VibrantAd team collaborating"
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 500px"
                    priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0d0b20] via-[#0d0b20]/20 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <p className="mb-1 text-xs uppercase tracking-widest text-[rgba(222,190,239,0.55)]">Our Team</p>
                    <p className="text-lg font-semibold text-white">
                      A collaborative studio built for
                      <br />
                      <span className="gradient-text">clarity, speed, and craft</span>
                    </p>
                  </div>
                </div>

                <div className="absolute -top-5 -left-8 w-[160px] rounded-2xl border border-[rgba(222,190,239,0.15)] bg-[#1c1a38]/95 p-4 shadow-2xl backdrop-blur-xl">
                  <p className="text-[10px] text-[rgba(222,190,239,0.55)]">Founded in</p>
                  <p className="mt-1 text-2xl font-bold text-white">PJ</p>
                  <p className="text-[10px] text-[#4ade80]">Kota Damansara, Selangor</p>
                </div>

                <div
                  className="absolute -bottom-5 -right-6 w-[170px] rounded-2xl border border-[rgba(222,190,239,0.15)] bg-[#1c1a38]/95 p-4 shadow-2xl"
                  style={{ animation: 'float 6s ease-in-out 1s infinite' }}
                >
                  <p className="text-[10px] text-[rgba(222,190,239,0.55)]">Delivery focus</p>
                  <p className="mt-1 text-2xl font-bold text-white">End-to-end</p>
                  <p className="text-[10px] text-[#f59e0b]">from strategy to execution</p>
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
          {stats.map((item) => (
            <div key={item.label}>
              <p className="font-display text-3xl font-bold gradient-text">{item.value}</p>
              <p className="mt-1 text-xs uppercase tracking-[0.18em] text-[rgba(222,190,239,0.42)]">{item.label}</p>
            </div>
          ))}
        </div>
      </div>

      <section className="py-20 md:py-32">
        <div className="mx-auto max-w-[1440px] px-6 md:px-12 xl:px-24">
          <div className="grid items-center gap-10 lg:grid-cols-2 xl:gap-16">
            <div className="relative">
              <div className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-[0_35px_80px_rgba(0,0,0,0.45)]">
                <Image
                  src={PHOTOS.strategySession}
                  alt="Strategy session with creative team"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-[#0d0b20]/60 via-transparent to-[#59529c]/20" />
              </div>
              <div className="absolute -bottom-6 -right-6 rounded-2xl border border-[rgba(222,190,239,0.15)] bg-[#16142e] px-6 py-5 shadow-2xl">
                <p className="text-xs uppercase tracking-widest text-[rgba(222,190,239,0.45)]">Our Mission</p>
                <p className="mt-2 max-w-[220px] text-sm leading-6 text-white">
                  Make digital growth feel sharper, more structured, and easier to sustain.
                </p>
              </div>
            </div>

            <div>
              <div className="mb-4 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.1em] text-[#debeef]">
                <span className="h-px w-5 bg-[#debeef]" />
                Our Story
              </div>
              <h2 className="mb-6 font-display text-4xl font-bold tracking-tight md:text-5xl">
                We grew because clients needed one team that could connect the dots.
              </h2>
              <p className="mb-6 leading-8 text-[rgba(250,223,210,0.7)]">
                Many businesses came to us with the same issue: marketing, design, website, and internal execution were
                being handled separately, which made everything slower and harder to scale.
              </p>
              <p className="mb-10 leading-8 text-[rgba(250,223,210,0.7)]">
                VibrantAd was built to close that gap. We work like a connected studio so strategy, creative, and
                technical delivery stay aligned from the first brief to the final rollout.
              </p>

              <div className="space-y-4">
                {timeline.map((item) => (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-[rgba(222,190,239,0.08)] bg-[rgba(255,255,255,0.03)] p-5"
                  >
                    <div className="text-xs font-semibold uppercase tracking-[0.16em] text-[#fadfd2]">{item.year}</div>
                    <h3 className="mt-2 font-display text-2xl text-white">{item.title}</h3>
                    <p className="mt-2 text-sm leading-7 text-[rgba(222,190,239,0.68)]">{item.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#100e26] py-20 md:py-32">
        <div className="mx-auto max-w-[1440px] px-6 md:px-12 xl:px-24">
          <div className="mb-16 text-center">
            <div className="mb-4 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.1em] text-[#debeef]">
              <span className="h-px w-5 bg-[#debeef]" />
              What Guides Us
              <span className="h-px w-5 bg-[#debeef]" />
            </div>
            <h2 className="font-display text-4xl font-bold tracking-tight md:text-5xl">
              Principles that keep the work
              <br />
              <span className="gradient-text">clear and useful</span>
            </h2>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {values.map((value) => (
              <article
                key={value.title}
                className="group relative overflow-hidden rounded-3xl border border-[rgba(222,190,239,0.08)] bg-[#16142e] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[rgba(222,190,239,0.18)]"
              >
                <div className="absolute right-0 top-0 h-32 w-32 rounded-full bg-[#59529c] opacity-[0.08] blur-2xl transition-opacity duration-300 group-hover:opacity-[0.14]" />
                <h3 className="relative font-display text-2xl text-white">{value.title}</h3>
                <p className="relative mt-4 text-sm leading-7 text-[rgba(222,190,239,0.6)]">{value.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-32">
        <div className="mx-auto max-w-[1440px] px-6 md:px-12 xl:px-24">
          <div className="grid items-center gap-10 lg:grid-cols-[0.95fr_1.05fr] xl:gap-16">
            <div>
              <div className="mb-4 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.1em] text-[#debeef]">
                <span className="h-px w-5 bg-[#debeef]" />
                Team Structure
              </div>
              <h2 className="mb-6 font-display text-4xl font-bold tracking-tight md:text-5xl">
                Specialists who work better when they work together.
              </h2>
              <p className="mb-10 max-w-[520px] leading-8 text-[rgba(250,223,210,0.7)]">
                We keep our team collaborative by design. That means strategy informs content, content informs web, and
                technical decisions support the larger growth picture instead of living in a silo.
              </p>

              <div className="grid gap-5 md:grid-cols-2">
                {team.map((item) => (
                  <article
                    key={item.name}
                    className="rounded-[26px] border border-[rgba(222,190,239,0.1)] bg-[rgba(255,255,255,0.03)] p-7"
                  >
                    <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-[rgba(222,190,239,0.1)] text-sm font-bold text-[#debeef]">
                      {item.name
                        .split(' ')
                        .map((part) => part[0])
                        .join('')
                        .slice(0, 2)}
                    </div>
                    <h3 className="font-display text-2xl text-white">{item.name}</h3>
                    <p className="mt-3 text-sm leading-7 text-[rgba(222,190,239,0.68)]">{item.detail}</p>
                  </article>
                ))}
              </div>
            </div>

            <div className="relative">
              <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-[rgba(222,190,239,0.12)] shadow-[0_40px_80px_rgba(0,0,0,0.5)]">
                <Image
                  src={PHOTOS.collaboration}
                  alt="Team collaboration in meeting room"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-[#0d0b20]/60 via-transparent to-[#59529c]/10" />
              </div>
              <div className="absolute -left-5 top-8 rounded-2xl border border-[rgba(222,190,239,0.15)] bg-[#1c1a38]/95 p-4 shadow-2xl backdrop-blur-xl">
                <p className="text-[10px] text-[rgba(222,190,239,0.55)]">Working style</p>
                <p className="mt-1 text-xl font-bold text-white">Cross-functional</p>
              </div>
              <div className="absolute -bottom-5 right-6 rounded-2xl border border-[rgba(222,190,239,0.15)] bg-[#1c1a38]/95 p-4 shadow-2xl backdrop-blur-xl">
                <p className="text-[10px] text-[rgba(222,190,239,0.55)]">Client experience</p>
                <p className="mt-1 text-xl font-bold text-white">Fast, clear, hands-on</p>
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
                Work With Us
              </p>
              <h2 className="mx-auto mb-5 max-w-3xl font-display text-4xl font-bold leading-tight md:text-5xl">
                If you want a team that can think big and still handle the details, we should talk.
              </h2>
              <p className="mx-auto mb-10 max-w-2xl leading-8 text-[rgba(250,223,210,0.72)]">
                Whether you need a sharper website, a stronger campaign engine, or a more joined-up digital presence, we
                can help shape the next phase with you.
              </p>
              <div className="flex flex-wrap justify-center gap-3">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#fadfd2] via-[#debeef] to-[#9b8fc0] px-7 py-3.5 text-sm font-semibold text-[#0d0b20] shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:opacity-90"
                >
                  Book a Consultation
                </Link>
                <Link
                  href="/works"
                  className="inline-flex items-center gap-2 rounded-full border border-[rgba(222,190,239,0.18)] px-7 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:border-[rgba(222,190,239,0.35)] hover:bg-[rgba(222,190,239,0.05)]"
                >
                  View Our Work
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
