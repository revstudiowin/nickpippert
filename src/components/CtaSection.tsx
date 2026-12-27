import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowDownRight, ArrowUpRight } from 'lucide-react'
import { BOOKING_URL } from '../data/siteContent'

gsap.registerPlugin(ScrollTrigger)

interface CtaSectionProps {
  onContactClick: () => void
}

export function CtaSection({ onContactClick }: CtaSectionProps) {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches
    if (prefersReduced) return

    const ctx = gsap.context(() => {
      gsap.from('.cta-reveal', {
        y: 28,
        opacity: 0,
        duration: 0.85,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 76%',
          once: true,
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-[#0b2b55] py-24 text-white sm:py-32 lg:py-40"
    >
      {/* Atmospheric Background Photo */}
      <img
        src="/images/lifestyle-mountain.jpg"
        alt=""
        aria-hidden="true"
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover object-center opacity-30"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#0b2b55]/95 via-[#0b2b55]/85 to-[#1a4c8f]/75" />

      <div className="relative z-10 mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="max-w-3xl">
          <div className="cta-reveal inline-flex items-center gap-3">
            <span className="h-[1.5px] w-8 bg-[#87aaf7]" />
            <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#87aaf7]">
              Take The First Step
            </span>
          </div>

          <h2 className="cta-reveal mt-5 font-display text-3xl font-extrabold leading-[1.02] tracking-[-0.02em] sm:text-5xl lg:text-[3.75rem]">
            YOUR NEXT CHAPTER STARTS WITH HOW YOU MOVE.
          </h2>

          <p className="cta-reveal mt-6 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg">
            Whether you’re working toward recovery, rebuilding strength, or
            preparing for what’s next, take the first step toward moving with
            greater confidence.
          </p>

          <div className="cta-reveal mt-9 flex flex-wrap items-center gap-4">
            <a
              href={BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-3 rounded-full bg-white px-7 py-4 text-xs sm:text-sm font-bold uppercase tracking-[0.12em] text-[#0b2b55] shadow-[0_14px_34px_rgba(0,0,0,0.25)] transition-all duration-300 hover:bg-[#e8eff8] hover:-translate-y-0.5"
            >
              <span>Start Your Journey</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

            <button
              type="button"
              onClick={onContactClick}
              className="group inline-flex items-center gap-2.5 rounded-full border border-white/30 bg-white/10 px-6 py-4 text-xs sm:text-sm font-semibold uppercase tracking-[0.12em] text-white backdrop-blur-sm transition-all duration-300 hover:border-white hover:bg-white/20"
            >
              <span>Get in Touch</span>
              <ArrowDownRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
