import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches
    if (prefersReduced) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.about-photo-mask',
        { clipPath: 'inset(12% 0% 12% 0%)', opacity: 0.4 },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          opacity: 1,
          duration: 1.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
            once: true,
          },
        }
      )

      gsap.from('.about-reveal', {
        y: 28,
        opacity: 0,
        duration: 0.8,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.about-copy-col',
          start: 'top 78%',
          once: true,
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative bg-white py-20 sm:py-28 lg:py-36"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Portrait Column */}
          <div className="lg:col-span-5">
            <div className="about-photo-mask relative overflow-hidden rounded-2xl bg-[#efede8] aspect-[4/5] shadow-[0_20px_50px_rgba(18,21,28,0.08)]">
              <img
                src="/images/nick-portrait.jpg"
                alt="Dr. Nick Pippert, Doctor of Physical Therapy and coach"
                loading="lazy"
                className="h-full w-full object-cover object-[48%_22%] transition-transform duration-700 hover:scale-[1.03]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0b2b55]/55 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 text-white">
                <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-white/80">
                  Our Mission
                </p>
                <p className="mt-0.5 font-display text-lg font-bold">
                  Dr. Nick Pippert, PT, DPT
                </p>
              </div>
            </div>
          </div>

          {/* Editorial Copy Column */}
          <div className="about-copy-col lg:col-span-7">
            <div className="about-reveal inline-flex items-center gap-3">
              <span className="h-[1.5px] w-8 bg-[#1a4c8f]" />
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#1a4c8f]">
                About Dr. Nick Pippert
              </span>
            </div>

            <h2 className="about-reveal mt-4 font-display text-3xl font-extrabold leading-[1.05] tracking-[-0.02em] text-[#12151c] sm:text-5xl lg:text-[3.25rem]">
              A DIFFERENT APPROACH TO MOVING FORWARD.
            </h2>

            {/* Pull Quote */}
            <blockquote className="about-reveal my-8 border-l-2 border-[#1a4c8f] pl-6">
              <p className="font-editorial text-2xl italic leading-snug text-[#1a4c8f] sm:text-3xl">
                “Healing starts with how you move and experience the world.”
              </p>
            </blockquote>

            <div className="about-reveal space-y-5 text-base leading-relaxed text-[#555c68] sm:text-[1.075rem]">
              <p>
                Dr. Nick Pippert is a Doctor of Physical Therapy and coach who’s
                passionate about helping people move better, feel stronger, and
                live fully.
              </p>
              <p>
                After overcoming an ACL tear personally and spending 5 years in
                clinical practice, Nick knows firsthand what it feels like to
                lose trust in your body—and what it takes to build it back. He
                combines physical therapy, strength training, and lifestyle
                coaching to help his clients reclaim their health, build
                resilience, and unlock their potential.
              </p>
              <p>
                Whether it’s tackling your next mountain, crushing a marathon,
                traveling abroad, or getting off the floor with your grandkids
                in tow, Nick brings practical tools and unwavering support to
                every step of the journey.
              </p>
            </div>

            {/* Verified Factual Callouts */}
            <div className="about-reveal mt-10 grid grid-cols-2 gap-6 border-t border-black/10 pt-8 max-w-lg">
              <div>
                <p className="font-display text-3xl font-extrabold text-[#1a4c8f] sm:text-4xl">
                  5 Years
                </p>
                <p className="mt-1 text-xs font-semibold uppercase tracking-[0.14em] text-[#555c68]">
                  In Clinical Practice
                </p>
              </div>
              <div>
                <p className="font-display text-3xl font-extrabold text-[#1a4c8f] sm:text-4xl">
                  PT + Coach
                </p>
                <p className="mt-1 text-xs font-semibold uppercase tracking-[0.14em] text-[#555c68]">
                  Rehab, Strength &amp; Lifestyle
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
