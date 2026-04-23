import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getServiceBySlug, serviceSlugs, services } from '@/data/services'

type ServicePageProps = {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return serviceSlugs.map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: ServicePageProps): Promise<Metadata> {
  const { slug } = await params
  const service = getServiceBySlug(slug)

  if (!service) {
    return {
      title: 'Service Not Found | VibrantAd',
    }
  }

  return {
    title: service.seoTitle,
    description: service.seoDescription,
  }
}

export default async function ServiceDetailPage({ params }: ServicePageProps) {
  const { slug } = await params
  const service = getServiceBySlug(slug)

  if (!service) {
    notFound()
  }

  const relatedServices = services.filter((item) => item.slug !== service.slug).slice(0, 3)

  return (
    <div className="bg-[#0d0b20] text-white">
      <section className="relative overflow-hidden pt-32 pb-20">
        <div className="absolute inset-0 grid-overlay pointer-events-none" />
        <div
          className="absolute left-[8%] top-20 h-72 w-72 rounded-full blur-3xl"
          style={{ backgroundColor: `${service.accent}30` }}
        />
        <div className="absolute right-[8%] bottom-10 h-72 w-72 rounded-full bg-[#debeef]/10 blur-3xl" />

        <div className="relative mx-auto max-w-[1280px] px-6 md:px-12 xl:px-20">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[rgba(222,190,239,0.75)] transition hover:text-white"
          >
            <span aria-hidden>←</span>
            Back to Services
          </Link>

          <div className="mt-8 grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
            <div>
              <div
                className="mb-6 inline-flex rounded-full border px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em]"
                style={{
                  color: service.accent,
                  borderColor: `${service.accent}55`,
                  backgroundColor: `${service.accent}12`,
                }}
              >
                {service.shortTitle}
              </div>
              <h1 className="max-w-4xl font-display text-[clamp(2.7rem,6vw,5.2rem)] font-bold leading-[0.98] tracking-tight">
                {service.title}
              </h1>
              <p className="mt-6 max-w-2xl text-base leading-8 text-[rgba(250,223,210,0.76)] md:text-lg">
                {service.intro}
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/contact"
                  className="inline-flex items-center rounded-full bg-gradient-to-r from-[#fadfd2] via-[#debeef] to-[#9b8fc0] px-5 py-3 text-sm font-semibold text-[#0d0b20] transition hover:-translate-y-0.5"
                >
                  Talk to Our Team
                </Link>
                <Link
                  href="/works"
                  className="inline-flex items-center rounded-full border border-[rgba(222,190,239,0.18)] px-5 py-3 text-sm font-semibold text-white transition hover:border-[rgba(222,190,239,0.36)] hover:bg-[rgba(222,190,239,0.06)]"
                >
                  See Related Work
                </Link>
              </div>
            </div>

            <div className="rounded-[30px] border border-[rgba(222,190,239,0.12)] bg-[rgba(255,255,255,0.03)] p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[rgba(222,190,239,0.56)]">Impact Snapshot</p>
              <div className="mt-5 font-display text-5xl text-white">{service.heroMetric}</div>
              <p className="mt-3 max-w-sm text-sm leading-7 text-[rgba(222,190,239,0.72)]">{service.heroMetricLabel}</p>
              <div className="mt-8 rounded-[22px] border border-[rgba(222,190,239,0.1)] bg-[rgba(255,255,255,0.03)] p-5">
                <p className="text-xs uppercase tracking-[0.2em] text-[rgba(222,190,239,0.52)]">Best Fit</p>
                <ul className="mt-4 space-y-3">
                  {service.idealFor.map((item) => (
                    <li key={item} className="flex gap-3 text-sm text-[rgba(250,223,210,0.78)]">
                      <span className="mt-1.5 h-2 w-2 flex-shrink-0 rounded-full" style={{ backgroundColor: service.accent }} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="pb-16">
        <div className="mx-auto grid max-w-[1280px] gap-8 px-6 md:px-12 xl:grid-cols-[0.9fr_1.1fr] xl:px-20">
          <article className="rounded-[28px] border border-[rgba(222,190,239,0.12)] bg-[rgba(255,255,255,0.03)] p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#debeef]">Deliverables</p>
            <ul className="mt-6 space-y-4">
              {service.deliverables.map((item) => (
                <li key={item} className="flex gap-3 text-sm leading-7 text-[rgba(250,223,210,0.78)]">
                  <span className="mt-2 h-2 w-2 flex-shrink-0 rounded-full" style={{ backgroundColor: service.accent }} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </article>

          <article className="rounded-[28px] border border-[rgba(222,190,239,0.12)] bg-[linear-gradient(180deg,rgba(89,82,156,0.14),rgba(255,255,255,0.03))] p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#debeef]">What This Unlocks</p>
            <div className="mt-6 grid gap-4 md:grid-cols-3">
              {service.outcomes.map((item) => (
                <div key={item} className="rounded-2xl border border-[rgba(222,190,239,0.08)] bg-[rgba(255,255,255,0.03)] p-5">
                  <p className="text-sm leading-7 text-white">{item}</p>
                </div>
              ))}
            </div>
          </article>
        </div>
      </section>

      <section className="pb-16">
        <div className="mx-auto max-w-[1280px] px-6 md:px-12 xl:px-20">
          <div className="rounded-[32px] border border-[rgba(222,190,239,0.12)] bg-[rgba(255,255,255,0.03)] p-8 md:p-10">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#debeef]">Our Process</p>
            <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
              {service.process.map((step, index) => (
                <article
                  key={step.title}
                  className="rounded-[24px] border border-[rgba(222,190,239,0.08)] bg-[rgba(255,255,255,0.025)] p-5"
                >
                  <div
                    className="mb-5 inline-flex h-10 w-10 items-center justify-center rounded-2xl text-sm font-bold text-white"
                    style={{ backgroundColor: `${service.accent}22`, border: `1px solid ${service.accent}55` }}
                  >
                    0{index + 1}
                  </div>
                  <h2 className="font-display text-2xl text-white">{step.title}</h2>
                  <p className="mt-3 text-sm leading-7 text-[rgba(222,190,239,0.72)]">{step.description}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="pb-24">
        <div className="mx-auto max-w-[1280px] px-6 md:px-12 xl:px-20">
          <div className="grid gap-8 xl:grid-cols-[0.85fr_1.15fr]">
            <div className="rounded-[30px] border border-[rgba(222,190,239,0.12)] bg-[linear-gradient(135deg,rgba(222,190,239,0.12),rgba(89,82,156,0.12))] p-8 md:p-10">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#fadfd2]">Next Step</p>
              <h2 className="mt-4 font-display text-4xl leading-tight text-white">
                Need this service tailored to your business goals?
              </h2>
              <p className="mt-5 text-base leading-8 text-[rgba(255,255,255,0.8)]">
                Tell us your timelines, priorities, and current blockers. We can recommend the right engagement scope
                without overcomplicating the starting point.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/contact"
                  className="inline-flex items-center rounded-full bg-[#0d0b20] px-5 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5"
                >
                  Request a Consultation
                </Link>
                <Link
                  href="/services"
                  className="inline-flex items-center rounded-full border border-[rgba(255,255,255,0.2)] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[rgba(255,255,255,0.08)]"
                >
                  Compare Services
                </Link>
              </div>
            </div>

            <div className="grid gap-5 md:grid-cols-3">
              {relatedServices.map((item) => (
                <Link
                  key={item.slug}
                  href={`/services/${item.slug}`}
                  className="rounded-[26px] border border-[rgba(222,190,239,0.12)] bg-[rgba(255,255,255,0.03)] p-6 transition hover:-translate-y-1 hover:border-[rgba(222,190,239,0.24)]"
                >
                  <div
                    className="mb-5 h-3 w-14 rounded-full"
                    style={{ backgroundColor: item.accent }}
                  />
                  <h3 className="font-display text-2xl text-white">{item.shortTitle}</h3>
                  <p className="mt-3 text-sm leading-7 text-[rgba(222,190,239,0.7)]">{item.summary}</p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
