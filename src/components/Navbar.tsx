import { useEffect, useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { BOOKING_URL, NAV_LINKS } from '../data/siteContent'

interface NavbarProps {
  onNavigate: (href: string) => void
}

export function Navbar({ onNavigate }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false)
    }
    if (mobileOpen) {
      document.body.style.overflow = 'hidden'
      window.addEventListener('keydown', onKeyDown)
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [mobileOpen])

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    e.preventDefault()
    setMobileOpen(false)
    onNavigate(href)
  }

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-white/90 backdrop-blur-md border-b border-black/8 py-3 shadow-[0_4px_24px_rgba(18,21,28,0.04)]'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="mx-auto flex max-w-[1360px] items-center justify-between px-5 sm:px-8 lg:px-12">
          {/* Brand Logo */}
          <a
            href="#home"
            onClick={(e) => handleLinkClick(e, '#home')}
            className="group flex items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1a4c8f] rounded-sm"
            aria-label="Dr. Nick Pippert — Home"
          >
            <img
              src="/images/np-logo.jpg"
              alt="NP Training & Wellness"
              className="h-10 sm:h-11 w-auto object-contain mix-blend-multiply transition-transform duration-300 group-hover:scale-[1.03]"
            />
          </a>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-8"
          >
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleLinkClick(e, item.href)}
                className="relative py-1 text-[13px] font-semibold uppercase tracking-[0.14em] text-[#12151c]/80 transition-colors duration-200 hover:text-[#1a4c8f] after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-0 after:bg-[#1a4c8f] after:transition-all after:duration-300 hover:after:w-full"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Desktop CTA + Mobile Toggle */}
          <div className="flex items-center gap-3">
            <a
              href={BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-2 rounded-full bg-[#1a4c8f] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-white transition-all duration-300 hover:bg-[#0b2b55] hover:shadow-[0_8px_24px_rgba(26,76,143,0.28)] active:scale-[0.98]"
            >
              <span>Start Your Journey</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex lg:hidden h-11 w-11 items-center justify-center rounded-full border border-black/10 bg-white/80 text-[#12151c] backdrop-blur-sm transition-colors hover:border-[#1a4c8f] hover:text-[#1a4c8f]"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Full-Screen Drawer */}
      <div
        aria-hidden={!mobileOpen}
        className={`fixed inset-0 z-40 lg:hidden transition-all duration-500 ${
          mobileOpen
            ? 'pointer-events-auto opacity-100'
            : 'pointer-events-none opacity-0'
        }`}
      >
        <div
          className="absolute inset-0 bg-[#0b2b55]/95 backdrop-blur-xl"
          onClick={() => setMobileOpen(false)}
        />
        <div
          className={`relative z-10 flex h-full flex-col justify-between px-7 pt-28 pb-10 text-white transition-transform duration-500 ease-out ${
            mobileOpen ? 'translate-y-0' : '-translate-y-6'
          }`}
        >
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-5">
            {NAV_LINKS.map((item, idx) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleLinkClick(e, item.href)}
                style={{ transitionDelay: mobileOpen ? `${idx * 45}ms` : '0ms' }}
                className={`group flex items-baseline justify-between border-b border-white/10 pb-4 font-display text-3xl font-bold tracking-tight transition-all duration-400 ${
                  mobileOpen
                    ? 'translate-x-0 opacity-100'
                    : '-translate-x-4 opacity-0'
                }`}
              >
                <span className="group-hover:text-[#87aaf7] transition-colors">
                  {item.label}
                </span>
                <span className="text-xs font-medium tracking-[0.2em] text-white/40">
                  0{idx + 1}
                </span>
              </a>
            ))}
          </nav>

          <div className="space-y-5">
            <a
              href={BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-white px-6 py-4 text-sm font-bold uppercase tracking-[0.12em] text-[#0b2b55] transition-transform active:scale-[0.98]"
            >
              <span>Start Your Journey</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <p className="text-center text-xs tracking-[0.18em] uppercase text-white/50">
              Dallas, TX · Dr. Nick Pippert, PT, DPT
            </p>
          </div>
        </div>
      </div>
    </>
  )
}
