import { ArrowUpRight } from 'lucide-react'
import {
  BOOKING_URL,
  COACHING_PAGE_URL,
  NAV_LINKS,
  SOCIAL_LINKS,
} from '../data/siteContent'

interface FooterProps {
  onNavigate: (href: string) => void
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-[#091e3b] text-white">
      <div className="mx-auto max-w-[1360px] px-5 pt-16 pb-10 sm:px-8 lg:px-12 lg:pt-20">
        <div className="grid grid-cols-1 gap-12 border-b border-white/10 pb-12 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <div className="inline-block rounded-xl bg-white px-4 py-2.5">
              <img
                src="/images/np-logo.jpg"
                alt="NP Training & Wellness"
                className="h-9 w-auto object-contain"
              />
            </div>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/70">
              Doctor of Physical Therapy and coach in Dallas, TX—combining
              physical therapy, strength training, and lifestyle coaching to
              help you move better, feel stronger, and live fully.
            </p>
            <a
              href={BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#87aaf7] hover:text-white transition-colors"
            >
              <span>Start Your Journey</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>

          {/* Navigation Column */}
          <div className="md:col-span-3">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-white/45">
              Navigation
            </p>
            <ul className="mt-4 space-y-3">
              {NAV_LINKS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault()
                      onNavigate(item.href)
                    }}
                    className="text-sm text-white/80 hover:text-white transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={COACHING_PAGE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-white/80 hover:text-white transition-colors"
                >
                  Private 1-on-1 Coaching
                </a>
              </li>
            </ul>
          </div>

          {/* Connect Column */}
          <div className="md:col-span-4">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-white/45">
              Location &amp; Social
            </p>
            <p className="mt-4 text-sm font-medium text-white">
              Dallas, TX, USA
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-white/15 px-3.5 py-1.5 text-xs font-medium text-white/80 transition-colors hover:border-[#87aaf7] hover:text-white"
                >
                  {social.name}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-8 flex flex-col items-start justify-between gap-4 text-xs text-white/50 sm:flex-row sm:items-center">
          <p>Copyright © 2026 Nick Pippert - All Rights Reserved.</p>
          <div className="flex items-center gap-6">
            <a
              href="https://policies.google.com/privacy"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white/80 transition-colors"
            >
              Privacy Policy
            </a>
            <a
              href="https://policies.google.com/terms"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white/80 transition-colors"
            >
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
