'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/services', label: 'Services' },
  { href: '/works', label: 'Our Works' },
  { href: '/blog', label: 'Blog' },
  { href: '/showcase', label: 'Showcase' },
  { href: '/careers', label: 'Careers' },
  { href: '/contact', label: 'Contact' },
]

export default function Navbar() {
  const pathname = usePathname()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  const isActiveLink = (href: string) => {
    if (href === '/') {
      return pathname === '/'
    }

    return pathname === href || pathname.startsWith(`${href}/`)
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  return (
    <>
      {/* ── Desktop / scrolled header ── */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-[rgba(13,11,32,0.9)] backdrop-blur-xl border-b border-[rgba(222,190,239,0.08)] py-3'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 xl:px-24">
          <nav className="flex items-center justify-between">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2.5 group">
              <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-gradient-to-br from-[#fadfd2] via-[#debeef] to-[#9b8fc0] shadow-lg">
                <svg viewBox="0 0 20 20" fill="none" className="w-4 h-4">
                  <path d="M3 14L8 6L11 10L14 7L17 14H3Z" fill="#080808" />
                </svg>
              </span>
              <span className="font-display font-bold text-lg text-white">
                Vibrant<span className="gradient-text">Ad</span>
              </span>
            </Link>

            {/* Desktop links */}
            <ul className="hidden lg:flex items-center gap-1">
              {navLinks.map(({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className={`relative font-body text-sm font-medium px-4 py-2 rounded-full transition-all duration-200 ${
                      isActiveLink(href)
                        ? 'text-white bg-[rgba(222,190,239,0.1)]'
                        : 'text-[rgba(222,190,239,0.65)] hover:text-white hover:bg-[rgba(222,190,239,0.06)]'
                    }`}
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>

            {/* Right side */}
            <div className="flex items-center gap-3">
              <Link
                href="/contact"
                className="hidden lg:inline-flex items-center gap-2 px-5 py-2.5 rounded-full font-body font-semibold text-sm text-[#0d0b20] bg-gradient-to-br from-[#fadfd2] via-[#debeef] to-[#9b8fc0] hover:opacity-90 hover:-translate-y-px transition-all duration-300 shadow-md"
              >
                Let&rsquo;s Talk
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path d="M2 7H12M12 7L8 3M12 7L8 11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </Link>

              {/* Hamburger */}
              <button
                className="lg:hidden flex flex-col justify-center items-center w-10 h-10 gap-1.5 rounded-xl border border-[rgba(222,190,239,0.15)] hover:border-[rgba(222,190,239,0.3)] transition-colors duration-200"
                onClick={() => setMenuOpen(true)}
                aria-label="Open menu"
              >
                <span className="w-5 h-px bg-white" />
                <span className="w-4 h-px bg-white" />
                <span className="w-5 h-px bg-white" />
              </button>
            </div>
          </nav>
        </div>
      </header>

      {/* ── Mobile menu ── */}
      <div
        className={`fixed inset-0 z-[100] flex flex-col bg-[#0d0b20] transition-all duration-300 ${
          menuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        {/* Top row */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-[rgba(222,190,239,0.08)]">
          <Link href="/" className="flex items-center gap-2.5" onClick={() => setMenuOpen(false)}>
            <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-gradient-to-br from-[#fadfd2] via-[#debeef] to-[#9b8fc0]">
              <svg viewBox="0 0 20 20" fill="none" className="w-4 h-4">
                <path d="M3 14L8 6L11 10L14 7L17 14H3Z" fill="#080808" />
              </svg>
            </span>
            <span className="font-display font-bold text-lg text-white">
              Vibrant<span className="gradient-text">Ad</span>
            </span>
          </Link>
          <button
            onClick={() => setMenuOpen(false)}
            className="w-10 h-10 flex items-center justify-center rounded-xl border border-[rgba(222,190,239,0.15)] hover:border-[rgba(222,190,239,0.3)] transition-colors duration-200"
            aria-label="Close"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <path d="M18 6L6 18M6 6L18 18" stroke="white" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        {/* Links */}
        <ul className="flex flex-col gap-1 p-6 flex-1">
          {navLinks.map(({ href, label }) => (
            <li key={href}>
              <Link
                href={href}
                onClick={() => setMenuOpen(false)}
                className={`block font-display font-semibold text-2xl py-3 px-4 rounded-xl transition-all duration-200 ${
                  isActiveLink(href)
                    ? 'text-white bg-[rgba(222,190,239,0.1)]'
                    : 'text-[rgba(222,190,239,0.65)] hover:text-white hover:bg-[rgba(222,190,239,0.06)]'
                }`}
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Bottom CTA */}
        <div className="p-6 border-t border-[rgba(222,190,239,0.08)]">
          <Link
            href="/contact"
            onClick={() => setMenuOpen(false)}
            className="flex items-center justify-center gap-2 w-full py-4 rounded-full font-body font-semibold text-[#0d0b20] bg-gradient-to-br from-[#fadfd2] via-[#debeef] to-[#9b8fc0]"
          >
            Let&rsquo;s Talk
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M3 8H13M13 8L9 4M13 8L9 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>
        </div>
      </div>
    </>
  )
}
