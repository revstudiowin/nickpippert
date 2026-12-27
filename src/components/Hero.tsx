import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { BOOKING_URL } from '../data/siteContent'

interface HeroProps {
  onLearnMore: () => void
}

export function Hero({ onLearnMore }: HeroProps) {
  const containerRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches
    if (prefersReduced) return

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })

      tl.from('.hero-eyebrow', {
        y: 16,
        opacity: 0,
        duration: 0.65,
      })
        .from(
          '.hero-line',
          {
            yPercent: 110,
            duration: 0.85,
            stagger: 0.11,
          },
          '-=0.35'
        )
        .from(
          '.hero-copy',
          {
            y: 20,
            opacity: 0,
            duration: 0.7,
          },
          '-=0.45'
        )
        .from(
          '.hero-cta',
          {
            y: 16,
            opacity: 0,
            duration: 0.6,
            stagger: 0.1,
          },
          '-=0.4'
        )
        .fromTo(
          '.hero-image-mask',
          { clipPath: 'inset(100% 0% 0% 0%)' },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            duration: 1.1,
            ease: 'power4.inOut',
          },
          0.2
        )
        .from(
          '.hero-image-inner',
          {
            scale: 1.1,
            duration: 1.3,
            ease: 'power3.out',
          },
          0.2
        )
        .from(
          '.hero-meta',
          {
            opacity: 0,
            y: 12,
            duration: 0.6,
          },
          '-=0.5'
        )
    }, containerRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="home"
      ref={containerRef}
      className="relative min-h-screen overflow-hidden bg-[#f8f7f4] pt-24 pb-12 sm:pt-28 lg:pt-32 lg:pb-16 flex items-center"
    >
      {/* Subtle architectural background accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 h-[75%] w-[42%] bg-gradient-to-b from-[#1a4c8f]/[0.04] to-transparent hidden lg:block"
      />

      <div className="relative mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Editorial Column */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <div className="hero-eyebrow mb-5 inline-flex items-center gap-3">
              <span className="h-[1.5px] w-8 bg-[#1a4c8f]" />
              <span className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.22em] text-[#1a4c8f]">
                Physical Therapy · Strength · Lifestyle
              </span>
            </div>

            <h1 className="font-display text-[2.65rem] leading-[0.95] font-extrabold tracking-[-0.03em] text-[#12151c] sm:text-6xl lg:text-[4.35rem] xl:text-[5rem]">
              <span className="block overflow-hidden pb-1">
                <span className="hero-line block">MOVE BETTER.</span>
              </span>
              <span className="block overflow-hidden pb-1">
                <span className="hero-line block text-[#1a4c8f]">
                  FEEL STRONGER.
                </span>
              </span>
              <span className="block overflow-hidden pb-1">
                <span className="hero-line block">LIVE FULLY.</span>
              </span>
            </h1>

            <p className="hero-copy mt-6 max-w-xl text-base leading-relaxed text-[#555c68] sm:text-lg lg:text-[1.15rem]">
              Personalized physical therapy and coaching to help you build
              strength, move with confidence, and get back to the life you want
              to live.
            </p>

            {/* CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={BOOKING_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="hero-cta group inline-flex items-center gap-3 rounded-full bg-[#1a4c8f] px-7 py-4 text-xs sm:text-sm font-bold uppercase tracking-[0.12em] text-white shadow-[0_12px_30px_rgba(26,76,143,0.25)] transition-all duration-300 hover:bg-[#0b2b55] hover:-translate-y-0.5 hover:shadow-[0_16px_36px_rgba(11,43,85,0.3)]"
              >
                <span>Start Your Journey</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              <button
                type="button"
                onClick={onLearnMore}
                className="hero-cta group inline-flex items-center gap-2.5 rounded-full border border-[#12151c]/15 bg-white/70 px-6 py-4 text-xs sm:text-sm font-semibold uppercase tracking-[0.12em] text-[#12151c] backdrop-blur-sm transition-all duration-300 hover:border-[#1a4c8f] hover:text-[#1a4c8f]"
              >
                <span>Get to Know Nick</span>
                <ArrowDown className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5" />
              </button>
            </div>

            {/* Bottom Metadata & Scroll Indicator */}
            <div className="hero-meta mt-10 lg:mt-14 flex items-center justify-between border-t border-black/8 pt-6 max-w-xl">
              <div className="flex items-center gap-6 text-xs font-medium tracking-[0.12em] uppercase text-[#555c68]">
                <span>Dallas, TX</span>
                <span className="h-1 w-1 rounded-full bg-[#1a4c8f]" />
                <span>Dr. Nick Pippert, PT, DPT</span>
              </div>

              <button
                type="button"
                onClick={onLearnMore}
                aria-label="Scroll to About section"
                className="hidden sm:inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#1a4c8f] hover:opacity-75 transition-opacity"
              >
                <span>Scroll</span>
                <span className="inline-block h-5 w-[1px] bg-[#1a4c8f] animate-pulse" />
              </button>
            </div>
          </div>

          {/* Right Photographic Column */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Restrained architectural frame accent */}
              <div
                aria-hidden="true"
                className="absolute -top-3 -right-3 h-full w-full rounded-2xl border border-[#1a4c8f]/20 hidden sm:block"
              />

              <div className="hero-image-mask relative overflow-hidden rounded-2xl bg-[#e9eaec] aspect-[4/5] shadow-[0_24px_60px_rgba(11,43,85,0.14)]">
                <img
                  src="/images/hero-movement.jpg"
                  alt="Active outdoor movement and strength training in morning sunlight"
                  className="hero-image-inner h-full w-full object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0b2b55]/50 via-transparent to-transparent" />

                <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between text-white">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-white/75">
                      Movement · Strength · Longevity
                    </p>
                    <p className="mt-1 font-editorial text-xl italic text-white">
                      Built for the life you want to live.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
