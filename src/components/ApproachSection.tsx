import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { APPROACH_PILLARS } from '../data/siteContent'

gsap.registerPlugin(ScrollTrigger)

export function ApproachSection() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches
    if (prefersReduced) return

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.approach-row').forEach((row) => {
        gsap.from(row, {
          y: 36,
          opacity: 0,
          duration: 0.85,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: row,
            start: 'top 80%',
            once: true,
          },
        })
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="approach"
      ref={sectionRef}
      className="bg-[#f8f7f4] py-20 sm:py-28 lg:py-36"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-black/10 pb-10 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-3">
              <span className="h-[1.5px] w-8 bg-[#1a4c8f]" />
              <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#1a4c8f]">
                The Approach
              </span>
            </div>
            <h2 className="mt-4 font-display text-3xl font-extrabold leading-[1.04] tracking-[-0.02em] text-[#12151c] sm:text-5xl lg:text-[3.25rem]">
              BUILT AROUND HOW YOU MOVE. AND HOW YOU WANT TO LIVE.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-[#555c68] sm:text-base">
            Three integrated pillars working together so clinical recovery
            translates directly into lasting strength and everyday freedom.
          </p>
        </div>

        {/* Editorial Pillar Rows (No generic 3-card grid) */}
        <div className="divide-y divide-black/10">
          {APPROACH_PILLARS.map((pillar, idx) => (
            <article
              key={pillar.num}
              className="approach-row group grid grid-cols-1 items-center gap-8 py-12 lg:grid-cols-12 lg:gap-12 lg:py-16"
            >
              {/* Giant Editorial Number */}
              <div className="lg:col-span-2 flex items-baseline justify-between lg:block">
                <span className="font-display text-5xl font-extrabold tracking-tighter text-outline-brand transition-colors duration-300 group-hover:text-[#1a4c8f] sm:text-6xl lg:text-7xl">
                  {pillar.num}
                </span>
                <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#1a4c8f] lg:hidden">
                  {pillar.subtitle}
                </span>
              </div>

              {/* Title + Description */}
              <div className="lg:col-span-5">
                <p className="hidden lg:block text-xs font-bold uppercase tracking-[0.2em] text-[#1a4c8f]">
                  {pillar.subtitle}
                </p>
                <h3 className="mt-1 font-display text-2xl font-extrabold tracking-tight text-[#12151c] sm:text-3xl lg:text-[2.15rem]">
                  {pillar.title}
                </h3>
                <p className="mt-4 text-base leading-relaxed text-[#555c68] sm:text-[1.05rem]">
                  {pillar.description}
                </p>
              </div>

              {/* Distinctive Editorial Image Crop */}
              <div
                className={`lg:col-span-5 ${
                  idx % 2 === 1 ? 'lg:pl-6' : ''
                }`}
              >
                <div className="relative overflow-hidden rounded-2xl bg-[#e9eaec] aspect-[16/10] shadow-[0_16px_40px_rgba(18,21,28,0.08)]">
                  <img
                    src={pillar.image}
                    alt={pillar.alt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-tr from-[#0b2b55]/25 via-transparent to-transparent opacity-70 transition-opacity duration-500 group-hover:opacity-40" />
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
