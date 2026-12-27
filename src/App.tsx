import { useCallback, useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { AboutSection } from './components/AboutSection'
import { BiggerPictureSection } from './components/BiggerPictureSection'
import { ApproachSection } from './components/ApproachSection'
import { PodcastSection } from './components/PodcastSection'
import { TestimonialsSection } from './components/TestimonialsSection'
import { CtaSection } from './components/CtaSection'
import { ContactSection } from './components/ContactSection'
import { Footer } from './components/Footer'

gsap.registerPlugin(ScrollTrigger)

export function App() {
  const lenisRef = useRef<Lenis | null>(null)

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches

    if (prefersReduced) return

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    })

    lenisRef.current = lenis
    lenis.on('scroll', ScrollTrigger.update)

    const tick = (time: number) => {
      lenis.raf(time * 1000)
    }
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)

    return () => {
      gsap.ticker.remove(tick)
      lenis.destroy()
      lenisRef.current = null
    }
  }, [])

  const scrollToTarget = useCallback((href: string) => {
    const id = href.replace('#', '')
    const el = document.getElementById(id)
    if (!el) return

    if (lenisRef.current) {
      lenisRef.current.scrollTo(el, { offset: -64 })
    } else {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }, [])

  return (
    <div className="min-h-screen bg-[#f8f7f4] text-[#12151c]">
      <Navbar onNavigate={scrollToTarget} />
      <main>
        <Hero onLearnMore={() => scrollToTarget('#about')} />
        <AboutSection />
        <BiggerPictureSection />
        <ApproachSection />
        <PodcastSection />
        <TestimonialsSection />
        <CtaSection onContactClick={() => scrollToTarget('#contact')} />
        <ContactSection />
      </main>
      <Footer onNavigate={scrollToTarget} />
    </div>
  )
}

export default App
