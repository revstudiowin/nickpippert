import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { LIFESTYLE_STORIES } from '../data/siteContent'

gsap.registerPlugin(ScrollTrigger)

export function BiggerPictureSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const [activeIndex, setActiveIndex] = useState(0)

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches
    if (prefersReduced) return

    const ctx = gsap.context(() => {
      gsap.from('.bp-header-reveal', {
        y: 26,
        opacity: 0,
        duration: 0.85,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 75%',
          once: true,
        },
      })

      gsap.utils.toArray<HTMLElement>('.bp-parallax-img').forEach((img) => {
        gsap.to(img, {
          yPercent: -8,
          ease: 'none',
          scrollTrigger: {
            trigger: img,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        })
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  const activeStory = LIFESTYLE_STORIES[activeIndex]

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-[#0b2b55] py-20 text-white sm:py-28 lg:py-36"
    >
      {/* Subtle radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 right-0 h-[520px] w-[520px] rounded-full bg-[#1e9cd7]/12 blur-[120px]"
      />

      <div className="relative mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        {/* Editorial Header */}
        <div className="max-w-4xl">
          <div className="bp-header-reveal inline-flex items-center gap-3">
            <span className="h-[1.5px] w-8 bg-[#87aaf7]" />
            <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#87aaf7]">
              The Bigger Picture
            </span>
          </div>

          <h2 className="bp-header-reveal mt-5 font-display text-3xl font-extrabold leading-[1.03] tracking-[-0.02em] sm:text-5xl lg:text-[3.35rem]">
            IT’S NOT JUST ABOUT MOVING WITHOUT PAIN.{' '}
            <span className="font-editorial font-normal italic text-[#87aaf7]">
              It’s about getting back to life.
            </span>
          </h2>
        </div>

        {/* Desktop Interactive Editorial Showcase */}
        <div className="mt-14 hidden lg:grid lg:grid-cols-12 lg:gap-12 lg:items-center">
          {/* Left: Story Selector List */}
          <div className="lg:col-span-5 space-y-2">
            {LIFESTYLE_STORIES.map((story, idx) => {
              const isActive = idx === activeIndex
              return (
                <button
                  key={story.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  onMouseEnter={() => setActiveIndex(idx)}
                  className={`group w-full text-left rounded-xl border p-5 transition-all duration-300 ${
                    isActive
                      ? 'border-white/25 bg-white/10 shadow-[0_12px_32px_rgba(0,0,0,0.2)]'
                      : 'border-white/5 bg-transparent hover:border-white/15 hover:bg-white/[0.04]'
                  }`}
                >
                  <div className="flex items-baseline justify-between gap-4">
                    <div className="flex items-baseline gap-4">
                      <span
                        className={`font-display text-xs font-bold tracking-[0.2em] ${
                          isActive ? 'text-[#87aaf7]' : 'text-white/40'
                        }`}
                      >
                        {story.num}
                      </span>
                      <h3 className="font-display text-xl font-bold tracking-tight text-white">
                        {story.title}
                      </h3>
                    </div>
                    <span
                      className={`h-2 w-2 rounded-full transition-all duration-300 ${
                        isActive ? 'bg-[#87aaf7] scale-110' : 'bg-white/20'
                      }`}
                    />
                  </div>
                  <p
                    className={`mt-2 pl-8 text-sm leading-relaxed transition-colors duration-300 ${
                      isActive ? 'text-white/85' : 'text-white/55'
                    }`}
                  >
                    {story.caption}
                  </p>
                </button>
              )
            })}
          </div>

          {/* Right: Large Featured Lifestyle Visual */}
          <div className="lg:col-span-7">
            <div className="relative overflow-hidden rounded-2xl bg-[#071c38] aspect-[16/11] shadow-[0_30px_80px_rgba(0,0,0,0.35)]">
              {LIFESTYLE_STORIES.map((story, idx) => (
                <img
                  key={story.id}
                  src={story.image}
                  alt={story.alt}
                  loading="lazy"
                  className={`bp-parallax-img absolute inset-0 h-[112%] w-full object-cover transition-opacity duration-700 ${
                    idx === activeIndex
                      ? 'opacity-100 scale-100'
                      : 'opacity-0 scale-105 pointer-events-none'
                  }`}
                />
              ))}
              <div className="absolute inset-0 bg-gradient-to-t from-[#071c38]/85 via-[#071c38]/15 to-transparent" />
              <div className="absolute bottom-7 left-7 right-7 flex items-end justify-between gap-6">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#87aaf7]">
                    {activeStory.num} / What You’re Training For
                  </span>
                  <p className="mt-1.5 font-display text-2xl font-bold text-white">
                    {activeStory.title}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile & Tablet Vertical Editorial Layout */}
        <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:hidden">
          {LIFESTYLE_STORIES.map((story) => (
            <article
              key={story.id}
              className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04]"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <img
                  src={story.image}
                  alt={story.alt}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0b2b55]/70 via-transparent to-transparent" />
                <span className="absolute top-3 left-3 rounded-full bg-[#0b2b55]/80 px-3 py-1 text-[11px] font-bold tracking-[0.18em] text-[#87aaf7] backdrop-blur-sm">
                  {story.num}
                </span>
              </div>
              <div className="p-5">
                <h3 className="font-display text-xl font-bold text-white">
                  {story.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-white/75">
                  {story.caption}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
