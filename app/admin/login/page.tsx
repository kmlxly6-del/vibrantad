import type { Metadata } from 'next'
import { redirect } from 'next/navigation'
import { loginCmsAction } from '@/app/admin/actions'
import { getCurrentCmsUser } from '@/lib/cms/auth'

export const metadata: Metadata = {
  title: 'CMS Login | VibrantAd',
  description: 'Internal login for the VibrantAd blog dashboard.',
}

type LoginPageProps = {
  searchParams: Promise<{ error?: string }>
}

export default async function AdminLoginPage({ searchParams }: LoginPageProps) {
  const user = await getCurrentCmsUser()
  const showDemoAccess = process.env.NODE_ENV !== 'production'

  if (user) {
    redirect('/admin')
  }

  const { error } = await searchParams

  return (
    <div className="min-h-screen overflow-hidden bg-[#0b0a1b] text-white">
      <div className="absolute inset-0 grid-overlay pointer-events-none" />
      <div className="absolute left-[10%] top-24 h-72 w-72 rounded-full bg-[#59529c]/25 blur-3xl" />
      <div className="absolute right-[8%] top-24 h-72 w-72 rounded-full bg-[#debeef]/12 blur-3xl" />

      <div className="relative mx-auto flex min-h-screen max-w-[1200px] items-center px-6 py-24 md:px-12">
        <div className="grid w-full items-center gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-[rgba(222,190,239,0.2)] bg-[rgba(222,190,239,0.06)] px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#debeef]">
              VibrantAd CMS
            </div>
            <h1 className="font-display text-[clamp(2.8rem,5vw,4.8rem)] font-bold leading-[1.02] tracking-tight">
              Blog dashboard for
              <span className="gradient-text"> admin and copywriter teams.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-[rgba(250,223,210,0.72)]">
              Use this internal login to create, update, and publish articles without touching the source code.
            </p>

            {showDemoAccess ? (
              <div className="mt-8 rounded-[28px] border border-[rgba(222,190,239,0.1)] bg-[rgba(255,255,255,0.03)] p-6">
                <p className="text-xs uppercase tracking-[0.18em] text-[rgba(222,190,239,0.52)]">Local demo access</p>
                <div className="mt-4 space-y-3 text-sm leading-7 text-[rgba(222,190,239,0.68)]">
                  <p>
                    <span className="font-semibold text-white">Admin:</span> <code>admin@vibrantad.local</code> / <code>Admin123!</code>
                  </p>
                  <p>
                    <span className="font-semibold text-white">Copywriter:</span> <code>copywriter@vibrantad.local</code> / <code>Copy123!</code>
                  </p>
                  <p>For production, replace these with <code>CMS_USERS_JSON</code> and <code>CMS_SESSION_SECRET</code>.</p>
                </div>
              </div>
            ) : null}
          </div>

          <div className="rounded-[32px] border border-[rgba(222,190,239,0.12)] bg-[rgba(14,13,35,0.78)] p-7 shadow-[0_30px_80px_rgba(0,0,0,0.4)] backdrop-blur-xl md:p-9">
            <h2 className="font-display text-3xl font-bold text-white">Sign in</h2>
            <p className="mt-3 text-sm leading-7 text-[rgba(222,190,239,0.68)]">
              Internal access is cookie-based and protected on the server side.
            </p>

            {error ? (
              <div className="mt-6 rounded-2xl border border-[rgba(248,113,113,0.25)] bg-[rgba(248,113,113,0.08)] px-4 py-3 text-sm text-[rgba(254,226,226,0.9)]">
                Email or password is incorrect.
              </div>
            ) : null}

            <form action={loginCmsAction} className="mt-8 space-y-5">
              <label className="block text-sm font-semibold text-[rgba(250,223,210,0.88)]">
                Email
                <input
                  type="email"
                  name="email"
                  required
                  className="mt-2 w-full rounded-2xl border border-[rgba(222,190,239,0.14)] bg-[rgba(255,255,255,0.03)] px-4 py-3 text-sm text-white outline-none transition placeholder:text-[rgba(222,190,239,0.32)] focus:border-[rgba(222,190,239,0.35)] focus:bg-[rgba(255,255,255,0.05)]"
                  placeholder="copywriter@vibrantad.local"
                />
              </label>

              <label className="block text-sm font-semibold text-[rgba(250,223,210,0.88)]">
                Password
                <input
                  type="password"
                  name="password"
                  required
                  className="mt-2 w-full rounded-2xl border border-[rgba(222,190,239,0.14)] bg-[rgba(255,255,255,0.03)] px-4 py-3 text-sm text-white outline-none transition placeholder:text-[rgba(222,190,239,0.32)] focus:border-[rgba(222,190,239,0.35)] focus:bg-[rgba(255,255,255,0.05)]"
                  placeholder="Enter your password"
                />
              </label>

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center rounded-full bg-gradient-to-r from-[#fadfd2] via-[#debeef] to-[#9b8fc0] px-5 py-3 text-sm font-semibold text-[#0d0b20] transition hover:-translate-y-0.5 hover:opacity-90"
              >
                Continue to Dashboard
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}
