'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useState } from 'react'
import type { WorkCategory } from '@/data/works'
import { workCategories, works } from '@/data/works'

const filterTabs: Array<'All' | WorkCategory> = ['All', ...workCategories]

export default function WorksCatalog() {
  const [activeFilter, setActiveFilter] = useState<'All' | WorkCategory>('All')

  const visibleWorks = works.filter((work) => activeFilter === 'All' || work.category === activeFilter)

  return (
    <div>
      <div className="mb-10 flex flex-wrap gap-3">
        {filterTabs.map((tab) => {
          const isActive = activeFilter === tab

          return (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveFilter(tab)}
              className={`rounded-full px-5 py-3 text-sm font-semibold transition ${
                isActive
                  ? 'bg-white text-[#0d0b20]'
                  : 'border border-[rgba(222,190,239,0.14)] bg-[rgba(255,255,255,0.03)] text-[rgba(222,190,239,0.72)] hover:border-[rgba(222,190,239,0.32)] hover:text-white'
              }`}
            >
              {tab}
            </button>
          )
        })}
      </div>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {visibleWorks.map((work) => (
          <Link
            key={work.slug}
            href={`/works/${work.slug}`}
            className="group flex h-full flex-col overflow-hidden rounded-[28px] border border-[rgba(222,190,239,0.12)] bg-[rgba(255,255,255,0.03)] transition hover:-translate-y-1.5 hover:border-[rgba(222,190,239,0.26)]"
          >
            <div className="relative aspect-[16/11] overflow-hidden bg-[#110f25]">
              <Image
                src={work.image}
                alt={work.title}
                fill
                className="object-cover transition duration-700 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[rgba(13,11,32,0.85)] via-transparent to-transparent" />
              <div className="absolute left-5 top-5 inline-flex rounded-full border border-[rgba(255,255,255,0.18)] bg-[rgba(13,11,32,0.45)] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-white backdrop-blur-sm">
                {work.category}
              </div>
            </div>

            <div className="flex flex-1 flex-col p-6">
              <div className="mb-4 flex items-center justify-between gap-4 text-xs uppercase tracking-[0.18em] text-[rgba(222,190,239,0.52)]">
                <span>{work.industry}</span>
                <span>{work.year}</span>
              </div>
              <h2 className="font-display text-[1.65rem] leading-tight text-white">{work.title}</h2>
              <p className="mt-4 flex-1 text-sm leading-7 text-[rgba(222,190,239,0.72)]">{work.summary}</p>
              <div className="mt-6 grid grid-cols-3 gap-3">
                {work.metrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="rounded-2xl border border-[rgba(222,190,239,0.08)] bg-[rgba(255,255,255,0.03)] p-3"
                  >
                    <div className="text-lg font-bold text-white">{metric.value}</div>
                    <div className="mt-1 text-[11px] uppercase tracking-[0.16em] text-[rgba(222,190,239,0.52)]">
                      {metric.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}
