import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ExternalLink, Play } from 'lucide-react'
import { PODCAST_DATA } from '../data/siteContent'

gsap.registerPlugin(ScrollTrigger)

export function PodcastSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const [isPlaying, setIsPlaying] = useState(false)

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches
    if (prefersReduced) return

    const ctx = gsap.context(() => {
      gsap.from('.podcast-reveal', {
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
      id="podcast"
      ref={sectionRef}
      className="relative bg-white py-20 sm:py-28 lg:py-36"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Editorial Left Column */}
          <div className="lg:col-span-5">
            <div className="podcast-reveal inline-flex items-center gap-3">
              <span className="h-[1.5px] w-8 bg-[#1a4c8f]" />
              <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#1a4c8f]">
                {PODCAST_DATA.eyebrow}
              </span>
            </div>

            <h2 className="podcast-reveal mt-4 font-display text-3xl font-extrabold leading-[1.04] tracking-[-0.02em] text-[#12151c] sm:text-4xl lg:text-[3rem]">
              {PODCAST_DATA.headline}
            </h2>

            <p className="podcast-reveal mt-5 text-base leading-relaxed text-[#555c68] sm:text-lg">
              {PODCAST_DATA.description}
            </p>

            {/* Episode Topic List */}
            <div className="podcast-reveal mt-8 border-t border-black/10 pt-6">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#12151c]">
                Featured Conversation · Ben Wendel
              </p>
              <div className="mt-4 flex flex-wrap gap-2.5">
                {PODCAST_DATA.topics.map((topic) => (
                  <span
                    key={topic}
                    className="rounded-full border border-[#1a4c8f]/20 bg-[#e8eff8]/60 px-4 py-1.5 text-xs font-semibold text-[#1a4c8f]"
                  >
                    {topic}
                  </span>
                ))}
              </div>
            </div>

            <div className="podcast-reveal mt-8">
              <a
                href={PODCAST_DATA.watchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#1a4c8f] hover:text-[#0b2b55] transition-colors"
              >
                <span>Watch on YouTube</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          {/* Media Player Right Column */}
          <div className="podcast-reveal lg:col-span-7">
            <div className="relative overflow-hidden rounded-2xl bg-[#0b2b55] aspect-video shadow-[0_28px_70px_rgba(11,43,85,0.18)]">
              {isPlaying ? (
                <iframe
                  src={PODCAST_DATA.embedUrl}
                  title="Dr. Nick Pippert conversation with Ben Wendel"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="h-full w-full border-0"
                />
              ) : (
                <button
                  type="button"
                  onClick={() => setIsPlaying(true)}
                  aria-label="Play podcast conversation with Ben Wendel"
                  className="group relative flex h-full w-full items-center justify-center text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1a4c8f]"
                >
                  <img
                    src={PODCAST_DATA.thumbnail}
                    alt="Dr. Nick Pippert and Ben Wendel podcast conversation thumbnail"
                    loading="lazy"
                    className="h-full w-full object-cover opacity-85 transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0b2b55]/90 via-[#0b2b55]/30 to-[#0b2b55]/20" />

                  {/* Center Play Button */}
                  <span className="relative z-10 flex h-20 w-20 items-center justify-center rounded-full bg-white text-[#1a4c8f] shadow-[0_16px_40px_rgba(0,0,0,0.35)] transition-all duration-300 group-hover:scale-110 group-hover:bg-[#1a4c8f] group-hover:text-white">
                    <Play className="h-7 w-7 fill-current translate-x-0.5" />
                  </span>

                  {/* Bottom Episode Label */}
                  <div className="absolute bottom-5 left-5 right-5 z-10 flex items-end justify-between text-white">
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#87aaf7]">
                        Listen &amp; Watch
                      </p>
                      <p className="mt-0.5 font-display text-lg font-bold sm:text-xl">
                        {PODCAST_DATA.guestLine}
                      </p>
                    </div>
                  </div>
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
