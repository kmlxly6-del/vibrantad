import Link from 'next/link'
import type { ReactNode } from 'react'
import type { CmsSessionUser } from '@/lib/cms/types'
import { logoutCmsAction } from '@/app/admin/actions'

type AdminShellProps = {
  title: string
  description: string
  user: CmsSessionUser
  children: ReactNode
}

const navItems = [
  { href: '/admin', label: 'Overview' },
  { href: '/admin/posts/new', label: 'New Article' },
  { href: '/blog', label: 'View Blog' },
]

export default function AdminShell({ title, description, user, children }: AdminShellProps) {
  return (
    <div className="min-h-screen bg-[#0b0a1b] text-white">
      <div className="absolute inset-0 grid-overlay pointer-events-none" />
      <div className="absolute left-[8%] top-20 h-72 w-72 rounded-full bg-[#59529c]/20 blur-3xl" />
      <div className="absolute right-[10%] top-28 h-72 w-72 rounded-full bg-[#debeef]/10 blur-3xl" />

      <div className="relative mx-auto max-w-[1440px] px-6 pb-20 pt-32 md:px-12 xl:px-20">
        <div className="mb-10 flex flex-col gap-5 rounded-[32px] border border-[rgba(222,190,239,0.12)] bg-[rgba(14,13,35,0.78)] p-6 shadow-[0_30px_80px_rgba(0,0,0,0.4)] backdrop-blur-xl md:flex-row md:items-center md:justify-between">
          <div>
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[rgba(222,190,239,0.2)] bg-[rgba(222,190,239,0.06)] px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#debeef]">
              Internal CMS
            </div>
            <h1 className="font-display text-[clamp(2rem,4vw,3.5rem)] font-bold tracking-tight">{title}</h1>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-[rgba(250,223,210,0.72)]">{description}</p>
          </div>

          <div className="flex flex-col gap-3 md:items-end">
            <div className="rounded-2xl border border-[rgba(222,190,239,0.12)] bg-[rgba(255,255,255,0.03)] px-4 py-3 text-sm">
              <p className="font-semibold text-white">{user.name}</p>
              <p className="text-[rgba(222,190,239,0.62)]">
                {user.email} · {user.role}
              </p>
            </div>
            <form action={logoutCmsAction}>
              <button
                type="submit"
                className="inline-flex rounded-full border border-[rgba(222,190,239,0.18)] px-4 py-2 text-sm font-semibold text-white transition hover:border-[rgba(255,255,255,0.3)] hover:bg-[rgba(255,255,255,0.05)]"
              >
                Log out
              </button>
            </form>
          </div>
        </div>

        <div className="mb-8 flex flex-wrap gap-3">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-full border border-[rgba(222,190,239,0.14)] bg-[rgba(255,255,255,0.03)] px-4 py-2 text-sm font-semibold text-[rgba(250,223,210,0.84)] transition hover:-translate-y-0.5 hover:border-[rgba(222,190,239,0.28)]"
            >
              {item.label}
            </Link>
          ))}
        </div>

        {children}
      </div>
    </div>
  )
}
