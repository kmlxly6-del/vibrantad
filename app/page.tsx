import Link from 'next/link'
import Image from 'next/image'
import ScrollReveal from '@/components/ScrollReveal'
import CounterAnimation from '@/components/CounterAnimation'

/* ─────────────────────────────────────────────────────────────
   PHOTOS — swap URLs here when you have real images
   Format: images.unsplash.com/photo-{ID}?auto=format&fit=crop
───────────────────────────────────────────────────────────── */
const PHOTOS = {
  // Hero section — person/team working (right side card)
  heroTeam: '/stock/home-hero-team.jpg',

  // Floating hero avatar previews (3 small circular team member photos)
  teamMember1: '/stock/avatar-1.jpg',
  teamMember2: '/stock/avatar-2.jpg',
  teamMember3: '/stock/avatar-3.jpg',
  teamMember4: '/stock/avatar-4.jpg',

  // Work bento — project photo cards
  workSocialMedia: '/stock/work-social.jpg',
  workWebsite: '/stock/work-website.jpg',

  // Agency/Team section — large team photo
  agencyTeam: '/stock/agency-team.jpg',

  // Testimonials — profile headshots
  testimonial1: '/stock/testimonial-1.jpg',
  testimonial2: '/stock/testimonial-2.jpg',
  testimonial3: '/stock/testimonial-3.jpg',
}

/* ─────────────────────────────────────────────────────────────
   DATA
───────────────────────────────────────────────────────────── */
const services = [
  {
    name: 'Social Media Solutions',
    desc: 'Strategic content creation, community management & growth campaigns across TikTok, IG & FB.',
    color: 'from-[#7c3aed] to-[#4f46e5]',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="w-7 h-7">
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
      </svg>
    ),
  },
  {
    name: 'AI & Automation',
    desc: 'Leverage cutting-edge AI tools and workflow automation to scale operations and marketing efficiency.',
    color: 'from-[#0ea5e9] to-[#6366f1]',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="w-7 h-7">
        <path d="M12 2a2 2 0 0 1 2 2c0 .74-.4 1.39-1 1.73V7h1a7 7 0 0 1 7 7h1a1 1 0 0 1 1 1v3a1 1 0 0 1-1 1h-1v1a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-1H2a1 1 0 0 1-1-1v-3a1 1 0 0 1 1-1h1a7 7 0 0 1 7-7h1V5.73A2 2 0 0 1 10 4a2 2 0 0 1 2-2zM9 14a1 1 0 1 0 2 0 1 1 0 0 0-2 0zm4 0a1 1 0 1 0 2 0 1 1 0 0 0-2 0z" />
      </svg>
    ),
  },
  {
    name: 'Web Development',
    desc: 'Beautiful, high-performance websites on Next.js — fast, SEO-ready, and built to convert visitors.',
    color: 'from-[#10b981] to-[#0ea5e9]',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="w-7 h-7">
        <polyline points="16 18 22 12 16 6" /><polyline points="8 6 2 12 8 18" />
      </svg>
    ),
  },
  {
    name: 'Video & Graphics',
    desc: 'Compelling visual storytelling — brand videos, motion graphics, photography & creative design.',
    color: 'from-[#f59e0b] to-[#ef4444]',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="w-7 h-7">
        <polygon points="23 7 16 12 23 17 23 7" /><rect x="1" y="5" width="15" height="14" rx="2" />
      </svg>
    ),
  },
  {
    name: 'SEO & SEM',
    desc: 'Data-driven search optimisation & paid search strategies that drive qualified traffic and real ROI.',
    color: 'from-[#ec4899] to-[#8b5cf6]',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="w-7 h-7">
        <circle cx="11" cy="11" r="8" /><path d="M21 21l-4.35-4.35" />
      </svg>
    ),
  },
  {
    name: 'Digital Marketing',
    desc: 'Full-funnel marketing — email, paid ads, influencer campaigns & analytics that move the needle.',
    color: 'from-[#14b8a6] to-[#7c3aed]',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="w-7 h-7">
        <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
      </svg>
    ),
  },
]

const clients = [
  'Astra Taipan', 'KL Wellness', 'Nexgen Labs', 'PrimeRetail',
  'GreenEarth', 'TechVault', 'AuraBeauty', 'LogiPro',
]

const testimonials = [
  {
    name: 'Ahmad Razif',
    role: 'CEO, Astra Taipan',
    quote: 'VibrantAd transformed our social media presence completely. Our TikTok grew from 2k to 80k followers in just 4 months — the results speak for themselves.',
    photo: PHOTOS.testimonial1,
    accent: '#7c3aed',
    initials: 'AR',
  },
  {
    name: 'Nurul Ain',
    role: 'Marketing Director, KL Wellness Hub',
    quote: 'The website they built for us is stunning and blazing fast. Our conversion rate jumped 47% within the first month after launch. Absolutely worth every ringgit.',
    photo: PHOTOS.testimonial2,
    accent: '#10b981',
    initials: 'NA',
  },
  {
    name: 'Daniel Lim',
    role: 'Founder, PrimeRetail',
    quote: "Best ROI we've ever gotten from a marketing agency. Their Google Ads strategy alone recovered their entire fee in the first 2 weeks.",
    photo: PHOTOS.testimonial3,
    accent: '#f59e0b',
    initials: 'DL',
  },
]

/* ─────────────────────────────────────────────────────────────
   PAGE
───────────────────────────────────────────────────────────── */
export default function HomePage() {
  return (
    <>
      <ScrollReveal />
      <CounterAnimation />

      {/* ══════════════════════════════════
          HERO
      ══════════════════════════════════ */}
      <section className="relative min-h-screen flex items-center overflow-hidden pt-28 pb-16">
        <div className="absolute inset-0 grid-overlay pointer-events-none" />
        <div className="absolute top-1/3 left-1/4 w-[600px] h-[600px] rounded-full bg-[#59529c] opacity-[0.13] blur-[130px] pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 w-[350px] h-[350px] rounded-full bg-[#debeef] opacity-[0.07] blur-[90px] pointer-events-none" />

        <div className="relative w-full max-w-[1440px] mx-auto px-6 md:px-12 xl:px-24">
          <div className="grid lg:grid-cols-2 gap-12 xl:gap-20 items-center">

            {/* ── Left: Copy ── */}
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[rgba(222,190,239,0.2)] bg-[rgba(222,190,239,0.05)] mb-8" data-reveal>
                <span className="w-2 h-2 rounded-full bg-[#4ade80] animate-pulse" />
                <span className="text-[#debeef] text-xs font-semibold tracking-[0.1em] uppercase font-body">Creative Digital Agency · Malaysia</span>
              </div>

              <h1 className="font-display font-bold text-[clamp(2.6rem,5vw,4.5rem)] leading-[1.04] tracking-tight mb-6" data-reveal data-reveal-delay="1">
                We Turn Ideas<br />Into Digital{' '}
                <span className="gradient-text">Masterpieces.</span>
              </h1>

              <p className="font-body text-lg text-[rgba(250,223,210,0.72)] max-w-[460px] leading-relaxed mb-10" data-reveal data-reveal-delay="2">
                Your strategic growth partner for social media, AI automation & web development in Malaysia.
              </p>

              <div className="flex flex-wrap gap-3 mb-12" data-reveal data-reveal-delay="3">
                <Link href="/contact" className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-body font-semibold text-[#0d0b20] bg-gradient-to-r from-[#fadfd2] via-[#debeef] to-[#9b8fc0] hover:opacity-90 hover:-translate-y-0.5 shadow-lg hover:shadow-[0_12px_32px_rgba(222,190,239,0.3)] transition-all duration-300 text-sm">
                  Get Free Consultation
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M3 8H13M13 8L9 4M13 8L9 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                </Link>
                <Link href="/works" className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-body font-semibold text-white text-sm border border-[rgba(222,190,239,0.18)] hover:border-[rgba(222,190,239,0.35)] hover:bg-[rgba(222,190,239,0.05)] hover:-translate-y-0.5 transition-all duration-300">
                  View Our Work
                </Link>
              </div>

              {/* Team avatars + social proof */}
              <div className="flex items-center gap-4" data-reveal data-reveal-delay="4">
                <div className="flex -space-x-3">
                  {[PHOTOS.teamMember1, PHOTOS.teamMember2, PHOTOS.teamMember3, PHOTOS.teamMember4].map((src, i) => (
                    <div key={i} className="w-10 h-10 rounded-full border-2 border-[#0d0b20] overflow-hidden relative flex-shrink-0">
                      <Image src={src} alt="Team member" fill className="object-cover" sizes="40px" />
                    </div>
                  ))}
                </div>
                <div>
                  <div className="flex items-center gap-1 mb-0.5">
                    {Array(5).fill(0).map((_,i) => (
                      <svg key={i} width="12" height="12" viewBox="0 0 24 24" fill="#f59e0b">
                        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                      </svg>
                    ))}
                  </div>
                  <p className="font-body text-xs text-[rgba(222,190,239,0.55)]">
                    <span className="text-white font-semibold">200+</span> happy clients across Malaysia
                  </p>
                </div>
              </div>
            </div>

            {/* ── Right: Photo card with floating UI ── */}
            <div className="relative flex justify-center" data-reveal data-reveal-delay="1">
              <div className="relative w-full max-w-[480px]">

                {/* Main photo card */}
                <div className="relative rounded-3xl overflow-hidden border border-[rgba(222,190,239,0.12)] shadow-[0_40px_100px_rgba(0,0,0,0.6)] aspect-[4/3]">
                  <Image
                    src={PHOTOS.heroTeam}
                    alt="VibrantAd team at work"
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 480px"
                    priority
                  />
                  {/* Gradient overlay — brand colours bleed in from bottom */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0d0b20] via-[#0d0b20]/20 to-transparent" />
                  {/* Bottom label */}
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <p className="font-body text-xs text-[rgba(222,190,239,0.55)] uppercase tracking-widest mb-1">Our Team</p>
                    <p className="font-display font-semibold text-white text-lg">30+ creative specialists<br /><span className="gradient-text">ready to grow your brand</span></p>
                  </div>
                </div>

                {/* Floating stat: followers */}
                <div className="absolute -top-5 -left-8 bg-[#1c1a38]/95 backdrop-blur-xl border border-[rgba(222,190,239,0.15)] rounded-2xl p-4 shadow-2xl animate-float w-[155px]">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-[#4ade80] to-[#10b981] flex items-center justify-center">
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5"><polyline points="22 7 13.5 15.5 8.5 10.5 2 17" /><polyline points="16 7 22 7 22 13" /></svg>
                    </div>
                    <span className="text-[10px] text-[rgba(222,190,239,0.55)] font-body">Avg. Followers</span>
                  </div>
                  <p className="font-display font-bold text-xl text-white">+18.4k</p>
                  <p className="text-[10px] text-[#4ade80] font-body mt-0.5">↑ per client/month</p>
                </div>

                {/* Floating stat: ROAS */}
                <div className="absolute -bottom-5 -right-6 bg-[#1c1a38]/95 backdrop-blur-xl border border-[rgba(222,190,239,0.15)] rounded-2xl p-4 shadow-2xl w-[165px]" style={{ animation: 'float 6s ease-in-out 1s infinite' }}>
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-[#f59e0b] to-[#ef4444] flex items-center justify-center">
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" /></svg>
                    </div>
                    <span className="text-[10px] text-[rgba(222,190,239,0.55)] font-body">Campaign ROAS</span>
                  </div>
                  <p className="font-display font-bold text-xl text-white">4.2×</p>
                  <p className="text-[10px] text-[#f59e0b] font-body mt-0.5">↑ vs last quarter</p>
                </div>

                <div className="absolute inset-0 -z-10 bg-[#59529c] opacity-20 blur-[70px] rounded-full scale-75" />
              </div>
            </div>
          </div>
        </div>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-30">
          <div className="w-px h-10 bg-gradient-to-b from-transparent via-[#debeef] to-transparent animate-pulse" />
          <span className="text-[9px] text-[#debeef] font-body tracking-[0.25em] uppercase">Scroll</span>
        </div>
      </section>

      {/* ══════════════════════════════════
          CLIENT LOGOS
      ══════════════════════════════════ */}
      <div className="border-y border-[rgba(222,190,239,0.07)] py-8">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 xl:px-24">
          <p className="text-center text-xs font-body font-semibold text-[rgba(222,190,239,0.35)] uppercase tracking-[0.2em] mb-8">Trusted by brands across Malaysia</p>
          <div className="flex flex-wrap justify-center gap-x-10 gap-y-5">
            {clients.map(name => (
              <span key={name} className="font-display font-bold text-sm text-[rgba(222,190,239,0.25)] hover:text-[rgba(222,190,239,0.55)] transition-colors duration-300 tracking-wide whitespace-nowrap cursor-default">
                {name}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* ══════════════════════════════════
          FEATURED WORK — bento grid
      ══════════════════════════════════ */}
      <section className="py-20 md:py-32">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 xl:px-24">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div>
              <div className="inline-flex items-center gap-2 text-[#debeef] text-xs font-body font-bold tracking-[0.1em] uppercase mb-4" data-reveal>
                <span className="w-5 h-px bg-[#debeef]" />Our Work
              </div>
              <h2 className="font-display font-bold text-4xl md:text-5xl tracking-tight" data-reveal data-reveal-delay="1">
                Results that<br /><span className="gradient-text">speak louder</span>
              </h2>
            </div>
            <Link href="/works" className="inline-flex items-center gap-2 text-sm font-body font-semibold text-[rgba(222,190,239,0.6)] hover:text-[#debeef] transition-colors duration-200 mb-1" data-reveal data-reveal-delay="2">
              See all projects
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M2 7H12M12 7L8 3M12 7L8 11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </Link>
          </div>

          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-5">

            {/* Card 1 — Social media photo + bar chart */}
            <div className="xl:col-span-2 group relative bg-[#16142e] border border-[rgba(222,190,239,0.08)] rounded-3xl overflow-hidden hover:border-[rgba(222,190,239,0.18)] transition-all duration-300" data-reveal>
              {/* Photo header */}
              <div className="relative h-48 overflow-hidden">
                <Image
                  src={PHOTOS.workSocialMedia}
                  alt="Social media campaign work"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                  sizes="(max-width: 1280px) 100vw, 800px"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#16142e]/30 to-[#16142e]" />
                <div className="absolute top-4 left-4">
                  <span className="text-[10px] font-body font-semibold text-white bg-[rgba(0,0,0,0.5)] backdrop-blur-sm px-3 py-1.5 rounded-full uppercase tracking-widest">Social Media + Content</span>
                </div>
                <div className="absolute top-4 right-4">
                  <span className="text-xs font-body font-semibold text-[#4ade80] bg-[rgba(74,222,128,0.15)] backdrop-blur-sm border border-[rgba(74,222,128,0.3)] px-3 py-1 rounded-full">+312% Engagement</span>
                </div>
              </div>
              {/* Chart */}
              <div className="p-6">
                <h3 className="font-display font-bold text-xl text-white mb-4">Astra Taipan</h3>
                <div className="flex items-end gap-2 h-20">
                  {[35, 55, 42, 68, 55, 85, 72, 100].map((h, i) => (
                    <div
                      key={i}
                      className={`flex-1 rounded-t-md ${i === 7 ? 'bg-gradient-to-t from-[#4F46E5] to-[#9333EA] shadow-[0_0_12px_rgba(99,102,241,0.4)]' : 'bg-[rgba(222,190,239,0.08)] group-hover:bg-[rgba(222,190,239,0.12)]'} transition-colors duration-300`}
                      style={{ height: `${h}%` }}
                    />
                  ))}
                </div>
                <div className="flex justify-between mt-2">
                  {['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug'].map(m => (
                    <span key={m} className="text-[10px] font-body text-[rgba(222,190,239,0.25)]">{m}</span>
                  ))}
                </div>
              </div>
            </div>

            {/* Card 2 — Web dev photo */}
            <div className="group relative bg-[#16142e] border border-[rgba(222,190,239,0.08)] rounded-3xl overflow-hidden hover:border-[rgba(222,190,239,0.18)] transition-all duration-300" data-reveal data-reveal-delay="1">
              <div className="relative h-48 overflow-hidden">
                <Image
                  src={PHOTOS.workWebsite}
                  alt="Web development dashboard"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                  sizes="(max-width: 1280px) 100vw, 400px"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#16142e]/30 to-[#16142e]" />
                <div className="absolute top-4 left-4">
                  <span className="text-[10px] font-body font-semibold text-white bg-[rgba(0,0,0,0.5)] backdrop-blur-sm px-3 py-1.5 rounded-full uppercase tracking-widest">Web Development</span>
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-start justify-between mb-3">
                  <h3 className="font-display font-bold text-xl text-white">KL Wellness Hub</h3>
                  <span className="text-xs font-body font-semibold text-[#4ade80] bg-[rgba(74,222,128,0.1)] border border-[rgba(74,222,128,0.2)] px-2 py-0.5 rounded-full flex-shrink-0 ml-2">98 Score</span>
                </div>
                {/* Browser frame mini */}
                <div className="rounded-xl overflow-hidden border border-[rgba(222,190,239,0.1)]">
                  <div className="flex items-center gap-1.5 px-3 py-2 bg-[rgba(222,190,239,0.04)]">
                    {['#ff5f57','#ffc030','#27c840'].map(c => <span key={c} className="w-2 h-2 rounded-full" style={{ background: c }} />)}
                  </div>
                  <div className="bg-[#0d0b20] p-3 space-y-1.5">
                    <div className="h-2 w-full rounded bg-gradient-to-r from-[#10b981]/30 to-[#0ea5e9]/20" />
                    <div className="h-2 w-3/4 rounded bg-[rgba(222,190,239,0.06)]" />
                    <div className="grid grid-cols-3 gap-1.5 mt-2">
                      {['from-[#10b981]/20','from-[#0ea5e9]/15','from-[#6366f1]/15'].map((g,i) => (
                        <div key={i} className={`h-8 rounded-lg bg-gradient-to-br ${g} to-transparent`} />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Card 3 — ROAS donut */}
            <div className="group relative bg-[#16142e] border border-[rgba(222,190,239,0.08)] rounded-3xl p-6 overflow-hidden hover:border-[rgba(222,190,239,0.18)] transition-all duration-300" data-reveal data-reveal-delay="2">
              <div className="absolute inset-0 bg-gradient-to-br from-[#f59e0b]/5 to-transparent group-hover:from-[#f59e0b]/10 transition-all duration-300" />
              <div className="relative">
                <span className="inline-block text-[10px] font-body font-semibold text-[rgba(222,190,239,0.45)] uppercase tracking-widest mb-1">SEO & Digital Ads</span>
                <h3 className="font-display font-bold text-xl text-white mb-1">PrimeRetail</h3>
                <span className="inline-block text-xs font-body font-semibold text-[#f59e0b] bg-[rgba(245,158,11,0.1)] border border-[rgba(245,158,11,0.2)] px-3 py-1 rounded-full mb-5">4.2× ROAS</span>
                <div className="flex items-center justify-center gap-5">
                  <div className="relative w-24 h-24 flex-shrink-0">
                    <svg viewBox="0 0 36 36" className="w-full h-full -rotate-90">
                      <circle cx="18" cy="18" r="14" fill="none" stroke="rgba(222,190,239,0.06)" strokeWidth="4" />
                      <circle cx="18" cy="18" r="14" fill="none" stroke="url(#grad1)" strokeWidth="4" strokeDasharray="65 35" strokeLinecap="round" />
                      <defs>
                        <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="0%">
                          <stop offset="0%" stopColor="#f59e0b" />
                          <stop offset="100%" stopColor="#ef4444" />
                        </linearGradient>
                      </defs>
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <span className="font-display font-bold text-xl text-white">4.2×</span>
                      <span className="text-[9px] text-[rgba(222,190,239,0.4)] font-body">ROAS</span>
                    </div>
                  </div>
                  <div className="space-y-2.5">
                    {[['Ad Spend','35%','#f59e0b'],['Revenue','65%','#ef4444']].map(([l,v,c]) => (
                      <div key={l as string}>
                        <div className="flex items-center gap-2 mb-0.5">
                          <span className="w-2 h-2 rounded-sm" style={{ background: c as string }} />
                          <span className="text-xs font-body text-[rgba(222,190,239,0.45)]">{l}</span>
                        </div>
                        <span className="text-sm font-display font-bold text-white">{v}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* CTA card */}
            <div className="xl:col-span-2 relative bg-gradient-to-br from-[#59529c]/30 to-[#16142e] border border-[rgba(222,190,239,0.12)] rounded-3xl p-8 flex flex-col md:flex-row items-center justify-between gap-6 overflow-hidden" data-reveal data-reveal-delay="1">
              <div className="absolute top-0 right-0 w-64 h-64 bg-[#debeef] opacity-5 blur-[60px] rounded-full pointer-events-none" />
              <div>
                <p className="font-body text-xs text-[rgba(222,190,239,0.5)] uppercase tracking-widest mb-2">Ready to be next?</p>
                <h3 className="font-display font-bold text-2xl text-white">Let&apos;s build your<br /><span className="gradient-text">success story</span></h3>
              </div>
              <Link href="/contact" className="flex-shrink-0 inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-body font-semibold text-sm text-[#0d0b20] bg-gradient-to-r from-[#fadfd2] via-[#debeef] to-[#9b8fc0] hover:opacity-90 hover:-translate-y-0.5 transition-all duration-300 shadow-lg">
                Start a Project
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M3 8H13M13 8L9 4M13 8L9 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════
          SERVICES
      ══════════════════════════════════ */}
      <section className="py-20 md:py-32 bg-[#100e26]" id="services">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 xl:px-24">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 text-[#debeef] text-xs font-body font-bold tracking-[0.1em] uppercase mb-4" data-reveal>
              <span className="w-5 h-px bg-[#debeef]" />What We Do<span className="w-5 h-px bg-[#debeef]" />
            </div>
            <h2 className="font-display font-bold text-4xl md:text-5xl tracking-tight mb-4" data-reveal data-reveal-delay="1">
              Everything you need to<br /><span className="gradient-text">dominate digitally</span>
            </h2>
            <p className="font-body text-[rgba(250,223,210,0.65)] max-w-md mx-auto" data-reveal data-reveal-delay="2">
              From ideation to execution — we cover the full digital spectrum so you can focus on running your business.
            </p>
          </div>

          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-5">
            {services.map(({ name, desc, icon, color }, i) => (
              <div
                key={name}
                className="group relative bg-[#16142e] border border-[rgba(222,190,239,0.07)] rounded-2xl p-7 hover:border-[rgba(222,190,239,0.18)] hover:-translate-y-1 transition-all duration-300 overflow-hidden cursor-pointer"
                data-reveal
                data-reveal-delay={String(i % 3)}
              >
                <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${color} opacity-[0.06] blur-2xl rounded-full group-hover:opacity-[0.12] transition-opacity duration-300`} />
                <div className={`relative w-12 h-12 rounded-xl bg-gradient-to-br ${color} p-[1px] mb-5`}>
                  <div className="w-full h-full rounded-xl bg-[#16142e] flex items-center justify-center text-white">{icon}</div>
                </div>
                <h3 className="font-display font-semibold text-lg text-white mb-2">{name}</h3>
                <p className="font-body text-sm text-[rgba(222,190,239,0.5)] leading-relaxed mb-5">{desc}</p>
                <span className="inline-flex items-center gap-1.5 text-xs font-body font-semibold text-[rgba(222,190,239,0.4)] group-hover:text-[#debeef] transition-colors duration-200">
                  Learn more
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none" className="group-hover:translate-x-1 transition-transform duration-200">
                    <path d="M2 6H10M10 6L7 3M10 6L7 9" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════
          AGENCY PHOTO SECTION
      ══════════════════════════════════ */}
      <section className="py-20 md:py-32">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 xl:px-24">
          <div className="grid lg:grid-cols-2 gap-10 xl:gap-16 items-center">

            {/* Photo */}
            <div className="relative" data-reveal>
              <div className="relative rounded-3xl overflow-hidden aspect-[4/3] shadow-[0_40px_80px_rgba(0,0,0,0.5)]">
                <Image
                  src={PHOTOS.agencyTeam}
                  alt="VibrantAd creative team collaborating"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-[#0d0b20]/60 via-transparent to-[#59529c]/20" />
              </div>
              {/* Overlapping stat card */}
              <div className="absolute -bottom-6 -right-6 md:-right-8 bg-[#16142e] border border-[rgba(222,190,239,0.15)] rounded-2xl px-6 py-5 shadow-2xl">
                <p className="font-body text-xs text-[rgba(222,190,239,0.45)] uppercase tracking-widest mb-1">Projects Delivered</p>
                <p className="font-display font-bold text-4xl gradient-text">500+</p>
                <div className="flex items-center gap-1.5 mt-2">
                  <div className="flex -space-x-2">
                    {[PHOTOS.teamMember1, PHOTOS.teamMember2, PHOTOS.teamMember3].map((src, i) => (
                      <div key={i} className="w-6 h-6 rounded-full border border-[#16142e] overflow-hidden relative">
                        <Image src={src} alt="" fill className="object-cover" sizes="24px" />
                      </div>
                    ))}
                  </div>
                  <span className="text-xs font-body text-[rgba(222,190,239,0.45)]">30+ specialists</span>
                </div>
              </div>
              {/* Brand glow */}
              <div className="absolute inset-0 -z-10 bg-[#59529c] opacity-15 blur-[80px] rounded-full" />
            </div>

            {/* Copy */}
            <div>
              <div className="inline-flex items-center gap-2 text-[#debeef] text-xs font-body font-bold tracking-[0.1em] uppercase mb-4" data-reveal>
                <span className="w-5 h-px bg-[#debeef]" />About Us
              </div>
              <h2 className="font-display font-bold text-4xl md:text-5xl tracking-tight mb-6" data-reveal data-reveal-delay="1">
                A team obsessed<br />with your <span className="gradient-text">growth</span>
              </h2>
              <p className="font-body text-[rgba(250,223,210,0.7)] leading-relaxed mb-6" data-reveal data-reveal-delay="2">
                Founded in Kota Damansara, VibrantAd has grown into a full-service digital powerhouse — serving brands from startups to enterprise across Malaysia and Southeast Asia.
              </p>
              <p className="font-body text-[rgba(250,223,210,0.7)] leading-relaxed mb-10" data-reveal data-reveal-delay="2">
                We combine human creativity with AI-powered tools, so your brand moves faster, looks better, and converts higher than the competition.
              </p>

              <div className="grid grid-cols-2 gap-5 mb-10" data-reveal data-reveal-delay="3">
                {[
                  { val: '7+', label: 'Years in business' },
                  { val: '200+', label: 'Clients served' },
                  { val: '30+', label: 'Team specialists' },
                  { val: '3', label: 'Industry awards' },
                ].map(({ val, label }) => (
                  <div key={label} className="border-l-2 border-[rgba(222,190,239,0.15)] pl-4">
                    <p className="font-display font-bold text-2xl gradient-text">{val}</p>
                    <p className="font-body text-xs text-[rgba(222,190,239,0.45)] mt-0.5">{label}</p>
                  </div>
                ))}
              </div>

              <Link href="/about" className="inline-flex items-center gap-2 font-body text-sm font-semibold text-[#debeef] border border-[rgba(222,190,239,0.2)] px-6 py-3 rounded-full hover:border-[rgba(222,190,239,0.4)] hover:bg-[rgba(222,190,239,0.05)] transition-all duration-300" data-reveal data-reveal-delay="4">
                Meet the Team
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M2 7H12M12 7L8 3M12 7L8 11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════
          TESTIMONIALS
      ══════════════════════════════════ */}
      <section className="py-20 md:py-32 bg-[#100e26]">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 xl:px-24">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 text-[#debeef] text-xs font-body font-bold tracking-[0.1em] uppercase mb-4" data-reveal>
              <span className="w-5 h-px bg-[#debeef]" />Client Stories<span className="w-5 h-px bg-[#debeef]" />
            </div>
            <h2 className="font-display font-bold text-4xl md:text-5xl tracking-tight" data-reveal data-reveal-delay="1">
              Don&apos;t take our word for it
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map(({ name, role, quote, photo, accent, initials }, i) => (
              <div
                key={name}
                className="relative bg-[#16142e] border border-[rgba(222,190,239,0.08)] rounded-2xl p-7 hover:border-[rgba(222,190,239,0.18)] hover:-translate-y-1 transition-all duration-300"
                data-reveal
                data-reveal-delay={String(i)}
              >
                <div className="absolute top-0 right-0 w-24 h-24 rounded-full blur-2xl opacity-[0.08] pointer-events-none" style={{ background: accent }} />

                {/* Stars */}
                <div className="flex gap-1 mb-5">
                  {Array(5).fill(0).map((_, i) => (
                    <svg key={i} width="14" height="14" viewBox="0 0 24 24" fill={accent} className="opacity-90">
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                    </svg>
                  ))}
                </div>

                <p className="font-body text-sm text-[rgba(250,223,210,0.72)] leading-relaxed mb-7 italic">&ldquo;{quote}&rdquo;</p>

                {/* Profile */}
                <div className="flex items-center gap-3">
                  <div className="relative w-11 h-11 rounded-full overflow-hidden border-2 flex-shrink-0" style={{ borderColor: `${accent}40` }}>
                    {/* Initials as bg fallback */}
                    <div
                      className="absolute inset-0 flex items-center justify-center text-xs font-display font-bold text-white"
                      style={{ background: `linear-gradient(135deg, ${accent}, rgba(89,82,156,0.8))` }}
                    >
                      {initials}
                    </div>
                    <Image
                      src={photo}
                      alt={name}
                      fill
                      className="object-cover z-10"
                      sizes="44px"
                    />
                  </div>
                  <div>
                    <p className="font-display font-semibold text-white text-sm">{name}</p>
                    <p className="font-body text-xs text-[rgba(222,190,239,0.45)]">{role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════
          CTA FINAL
      ══════════════════════════════════ */}
      <section className="py-20 md:py-32 px-6 md:px-12 xl:px-24">
        <div className="max-w-[1440px] mx-auto">
          <div className="relative overflow-hidden rounded-3xl bg-[#16142e] border border-[rgba(222,190,239,0.12)] p-12 md:p-20" data-reveal>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[300px] bg-[#59529c] opacity-20 blur-[90px] rounded-full pointer-events-none" />
            <div className="absolute -top-10 -right-10 w-56 h-56 border border-[rgba(222,190,239,0.06)] rounded-full pointer-events-none" />
            <div className="absolute -top-5 -right-5 w-32 h-32 border border-[rgba(222,190,239,0.04)] rounded-full pointer-events-none" />

            <div className="relative grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <div className="inline-flex items-center gap-2 text-[#debeef] text-xs font-body font-bold tracking-[0.1em] uppercase mb-6">
                  <span className="w-5 h-px bg-[#debeef]" />Start Today
                </div>
                <h2 className="font-display font-bold text-4xl md:text-5xl xl:text-6xl tracking-tight mb-6">
                  Ready to Elevate<br />
                  <span className="gradient-text">Your Brand?</span>
                </h2>
                <p className="font-body text-[rgba(250,223,210,0.72)] text-lg leading-relaxed">
                  Let&rsquo;s build something remarkable together. Tell us about your project and we&rsquo;ll respond within 24 hours.
                </p>
              </div>
              <div className="flex flex-col gap-5">
                <div className="flex flex-wrap gap-4">
                  <Link href="/contact" className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-body font-semibold text-[#0d0b20] bg-gradient-to-r from-[#fadfd2] via-[#debeef] to-[#9b8fc0] hover:opacity-90 hover:-translate-y-0.5 transition-all duration-300 shadow-lg hover:shadow-[0_12px_40px_rgba(222,190,239,0.3)]">
                    Get a Free Consultation
                    <svg width="18" height="18" viewBox="0 0 18 18" fill="none"><path d="M3.75 9H14.25M14.25 9L10.5 5.25M14.25 9L10.5 12.75" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" /></svg>
                  </Link>
                  <a href="https://wa.me/60139254088?text=Hi%20VibrantAd%2C%20I%20am%20interested%20in%20your%20services" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-body font-semibold text-white border border-[rgba(222,190,239,0.2)] hover:border-[rgba(255,255,255,0.3)] hover:bg-[rgba(255,255,255,0.06)] hover:-translate-y-0.5 transition-all duration-300">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z" /></svg>
                    WhatsApp Us
                  </a>
                </div>
                <div className="flex flex-wrap gap-5 text-sm font-body text-[rgba(222,190,239,0.5)]">
                  {['No commitment required', 'Response within 24h', 'Kota Damansara, PJ'].map(item => (
                    <span key={item} className="flex items-center gap-2">
                      <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M2 7L5.5 10.5L12 4" stroke="#debeef" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
