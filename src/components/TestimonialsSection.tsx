import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowLeft, ArrowRight, Quote } from 'lucide-react'
import { TESTIMONIALS } from '../data/siteContent'

gsap.registerPlugin(ScrollTrigger)

export function TestimonialsSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const [activeIdx, setActiveIdx] = useState(0)

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches
    if (prefersReduced) return

    const ctx = gsap.context(() => {
      gsap.from('.testi-reveal', {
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

  const current = TESTIMONIALS[activeIdx]

  const prev = () =>
    setActiveIdx((i) => (i - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)
  const next = () => setActiveIdx((i) => (i + 1) % TESTIMONIALS.length)

  return (
    <section
      id="testimonials"
      ref={sectionRef}
      className="relative bg-[#efede8] py-20 sm:py-28 lg:py-36"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-black/10 pb-10 sm:flex-row sm:items-end">
          <div>
            <div className="testi-reveal inline-flex items-center gap-3">
              <span className="h-[1.5px] w-8 bg-[#1a4c8f]" />
              <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#1a4c8f]">
                Client Experiences
              </span>
            </div>
            <h2 className="testi-reveal mt-4 font-display text-3xl font-extrabold leading-[1.04] tracking-[-0.02em] text-[#12151c] sm:text-5xl lg:text-[3.25rem]">
              REAL EXPERIENCES. PERSONAL PROGRESS.
            </h2>
          </div>

          {/* Controls */}
          <div className="testi-reveal flex items-center gap-3">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous testimonial"
              className="flex h-12 w-12 items-center justify-center rounded-full border border-black/15 bg-white text-[#12151c] transition-all hover:border-[#1a4c8f] hover:bg-[#1a4c8f] hover:text-white"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next testimonial"
              className="flex h-12 w-12 items-center justify-center rounded-full border border-black/15 bg-white text-[#12151c] transition-all hover:border-[#1a4c8f] hover:bg-[#1a4c8f] hover:text-white"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Editorial Testimonial Showcase */}
        <div className="testi-reveal mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Client Selector Tabs (Desktop Left / Mobile Top) */}
          <div className="lg:col-span-4 flex flex-row gap-3 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible lg:pb-0">
            {TESTIMONIALS.map((item, idx) => {
              const active = idx === activeIdx
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  className={`min-w-[200px] lg:min-w-0 text-left rounded-2xl border p-5 transition-all duration-300 ${
                    active
                      ? 'border-[#1a4c8f] bg-white shadow-[0_14px_34px_rgba(26,76,143,0.1)]'
                      : 'border-black/8 bg-white/50 hover:bg-white/80'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-display text-lg font-extrabold text-[#12151c]">
                      {item.name}
                    </span>
                    <span
                      className={`text-xs font-bold tracking-[0.18em] ${
                        active ? 'text-[#1a4c8f]' : 'text-black/30'
                      }`}
                    >
                      0{idx + 1}
                    </span>
                  </div>
                  <p className="mt-1 text-xs font-semibold uppercase tracking-[0.14em] text-[#1a4c8f]">
                    {item.context}
                  </p>
                </button>
              )
            })}
          </div>

          {/* Active Quote Panel */}
          <div className="lg:col-span-8">
            <div className="relative rounded-3xl bg-white p-7 sm:p-10 lg:p-14 shadow-[0_24px_60px_rgba(18,21,28,0.06)]">
              <Quote
                aria-hidden="true"
                className="h-10 w-10 text-[#1a4c8f]/20 mb-6"
              />

              <p className="font-editorial text-2xl italic leading-snug text-[#1a4c8f] sm:text-3xl">
                “{current.highlight}”
              </p>

              <blockquote className="mt-6 text-base leading-relaxed text-[#555c68] sm:text-lg">
                {current.quote}
              </blockquote>

              <div className="mt-8 flex items-center justify-between border-t border-black/8 pt-6">
                <div>
                  <p className="font-display text-lg font-extrabold text-[#12151c]">
                    {current.name}
                  </p>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#555c68]">
                    {current.context}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  {TESTIMONIALS.map((t, idx) => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setActiveIdx(idx)}
                      aria-label={`View testimonial from ${t.name}`}
                      className={`h-2 rounded-full transition-all duration-300 ${
                        idx === activeIdx
                          ? 'w-8 bg-[#1a4c8f]'
                          : 'w-2 bg-black/15 hover:bg-black/30'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
