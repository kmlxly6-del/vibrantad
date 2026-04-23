import Link from 'next/link'

const services = [
  { label: 'Social Media Management', href: '/services/social-media' },
  { label: 'AI & Automation', href: '/services/ai-automation' },
  { label: 'Video & Graphics', href: '/services/video-graphics' },
  { label: 'SEO & SEM', href: '/services/seo-sem' },
  { label: 'Web Development', href: '/services/web-development' },
  { label: 'Digital Marketing', href: '/services/digital-marketing' },
]

const companyLinks = [
  { href: '/', label: 'Home' },
  { href: '/works', label: 'Our Works' },
  { href: '/blog', label: 'Blog' },
  { href: '/showcase', label: 'Showcase' },
  { href: '/about', label: 'About Us' },
  { href: '/careers', label: 'Careers' },
  { href: '/contact', label: 'Contact Us' },
]

const socials = [
  {
    label: 'Facebook',
    href: 'https://facebook.com/vibrantad',
    icon: <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />,
  },
  {
    label: 'Instagram',
    href: 'https://instagram.com/vibrantad',
    icon: (
      <>
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
      </>
    ),
  },
  {
    label: 'TikTok',
    href: 'https://tiktok.com/@vibrantad',
    icon: <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />,
  },
  {
    label: 'LinkedIn',
    href: 'https://linkedin.com/company/vibrantad',
    icon: (
      <>
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect x="2" y="9" width="4" height="12" />
        <circle cx="4" cy="4" r="2" />
      </>
    ),
  },
]

export default function Footer() {
  return (
    <footer className="bg-[#100e26] border-t border-[rgba(222,190,239,0.08)]">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 xl:px-24 pt-16 pb-8">

        {/* Top grid */}
        <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-12 mb-16">

          {/* Brand col */}
          <div className="xl:col-span-1">
            <Link href="/" className="inline-flex items-center gap-2.5 mb-5">
              <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-gradient-to-br from-[#fadfd2] via-[#debeef] to-[#9b8fc0]">
                <svg viewBox="0 0 20 20" fill="none" className="w-4 h-4">
                  <path d="M3 14L8 6L11 10L14 7L17 14H3Z" fill="#080808" />
                </svg>
              </span>
              <span className="font-display font-bold text-lg text-white">
                Vibrant<span className="gradient-text">Ad</span>
              </span>
            </Link>
            <p className="font-body text-sm text-[rgba(222,190,239,0.55)] leading-relaxed mb-6">
              A creative digital marketing agency focused on impactful solutions for your business growth in Malaysia and beyond.
            </p>
            <div className="flex gap-3">
              {socials.map(({ label, href, icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-9 h-9 flex items-center justify-center rounded-xl border border-[rgba(222,190,239,0.12)] text-[rgba(222,190,239,0.5)] hover:border-[rgba(222,190,239,0.3)] hover:text-[#debeef] transition-all duration-200"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    {icon}
                  </svg>
                </a>
              ))}
            </div>
          </div>

          {/* Services col */}
          <div>
            <p className="font-display font-semibold text-white text-sm mb-5 uppercase tracking-widest">Services</p>
            <ul className="space-y-3">
              {services.map(({ label, href }) => (
                <li key={label}>
                  <Link
                    href={href}
                    className="font-body text-sm text-[rgba(222,190,239,0.55)] hover:text-[#debeef] transition-colors duration-200"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company col */}
          <div>
            <p className="font-display font-semibold text-white text-sm mb-5 uppercase tracking-widest">Company</p>
            <ul className="space-y-3">
              {companyLinks.map(({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="font-body text-sm text-[rgba(222,190,239,0.55)] hover:text-[#debeef] transition-colors duration-200"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact col */}
          <div>
            <p className="font-display font-semibold text-white text-sm mb-5 uppercase tracking-widest">Contact</p>
            <div className="space-y-4 mb-6">
              <div className="flex gap-3">
                <svg className="flex-shrink-0 mt-0.5" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#debeef" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.62 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 9.91a16 16 0 0 0 6.06 6.06l.96-.96a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
                <div>
                  <a href="tel:+60361433313" className="block font-body text-sm text-[rgba(222,190,239,0.55)] hover:text-[#debeef] transition-colors duration-200">+60 3-6143 3313</a>
                  <a href="tel:+60139254088" className="block font-body text-sm text-[rgba(222,190,239,0.55)] hover:text-[#debeef] transition-colors duration-200">+60 13-925 4088</a>
                </div>
              </div>
              <div className="flex gap-3">
                <svg className="flex-shrink-0 mt-0.5" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#debeef" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" />
                </svg>
                <p className="font-body text-sm text-[rgba(222,190,239,0.55)]">
                  No 37, Level 2 &amp; 3, Jalan PJU 5/20E,<br />
                  Kota Damansara, 47810 PJ, Selangor
                </p>
              </div>
              <div className="flex gap-3">
                <svg className="flex-shrink-0 mt-0.5" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#debeef" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" /><polyline points="22,6 12,13 2,6" />
                </svg>
                <a href="mailto:hello@vibrantad.com" className="font-body text-sm text-[rgba(222,190,239,0.55)] hover:text-[#debeef] transition-colors duration-200">
                  hello@vibrantad.com
                </a>
              </div>
            </div>

            <a
              href="https://wa.me/60139254088?text=Hi%20VibrantAd%2C%20I%20am%20interested%20in%20your%20services"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full font-body font-semibold text-sm text-[#0d0b20] bg-gradient-to-br from-[#fadfd2] via-[#debeef] to-[#9b8fc0] hover:opacity-90 transition-all duration-300 shadow-md"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z" />
              </svg>
              WhatsApp Us
            </a>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-8 border-t border-[rgba(222,190,239,0.08)]">
          <p className="font-body text-xs text-[rgba(222,190,239,0.4)]">
            &copy; {new Date().getFullYear()} Vibrant Tactic Sdn Bhd (938170-U). All rights reserved.
          </p>
          <div className="flex gap-6">
            {['Privacy Policy', 'Terms of Service'].map(item => (
              <a key={item} href="#" className="font-body text-xs text-[rgba(222,190,239,0.4)] hover:text-[rgba(222,190,239,0.7)] transition-colors duration-200">
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
