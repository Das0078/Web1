import { useEffect, useRef, useState } from 'react'
import Spline from '@splinetool/react-spline'
import gsap from 'gsap'

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null)
  const headingRef = useRef<HTMLHeadingElement>(null)
  const subRef = useRef<HTMLParagraphElement>(null)
  const ctaRef = useRef<HTMLDivElement>(null)
  const badgeRef = useRef<HTMLDivElement>(null)
  const splineContainerRef = useRef<HTMLDivElement>(null)
  
  const [displayedText, setDisplayedText] = useState("")
  const fullText = "Your dreams deserve more"

  useEffect(() => {
    let index = 0
    const interval = setInterval(() => {
      setDisplayedText(fullText.slice(0, index + 1))
      index++
      if (index >= fullText.length) {
        clearInterval(interval)
      }
    }, 100)
    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })

      tl.fromTo(
        badgeRef.current,
        { y: 30, opacity: 0, scale: 0.9 },
        { y: 0, opacity: 1, scale: 1, duration: 0.8, delay: 0.5 }
      )
        .fromTo(
          headingRef.current,
          { y: 60, opacity: 0 },
          { y: 0, opacity: 1, duration: 1 },
          '-=0.4'
        )
        .fromTo(
          subRef.current,
          { y: 40, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8 },
          '-=0.5'
        )
        .fromTo(
          ctaRef.current,
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8 },
          '-=0.4'
        )
        .fromTo(
          splineContainerRef.current,
          { opacity: 0, scale: 0.95 },
          { opacity: 1, scale: 1, duration: 1.2, ease: 'power2.out' },
          '-=0.8'
        )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative w-full h-screen min-h-[700px] flex items-center justify-center overflow-hidden"
    >
      {/* Grid pattern background */}
      <div className="grid-pattern" />

      {/* Radial gradient overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(66,99,235,0.08)_0%,_transparent_70%)]" />

      {/* Spline 3D Scene — fills the viewport behind text */}
      <div
        ref={splineContainerRef}
        className="spline-wrapper opacity-0"
      >
        <Spline scene="https://prod.spline.design/ta9TqPQuhyhWaEZm/scene.splinecode" />
      </div>

      {/* Hero Content Overlay */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center flex flex-col items-center">
        {/* Badge */}
        {/* <div
          ref={badgeRef}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-xs font-medium text-verse-300 mb-8 opacity-0"
        > */}
          {/* <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-verse-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-verse-500" />
          </span> */}
          {/* Now available — VerseIt Platform v3.0 */}
        {/* </div> */}

        {/* Heading */}
        {/* <h1
          ref={headingRef}
          className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold leading-[0.95] tracking-tight mb-6 opacity-0"
        >
          <span className="block text-text-primary">Build the</span>
          <span className="block text-gradient mt-2">Future, Faster.</span>
        </h1> */}

        {/* Subheading */}
        {/* <p
          ref={subRef}
          className="max-w-2xl text-base sm:text-lg md:text-xl text-text-secondary leading-relaxed mb-10 opacity-0"
        >
          VerseIt is the enterprise-grade platform that empowers teams to build,
          deploy, and scale modern applications — with zero friction and
          infinite possibilities.
        </p> */}

        {/* CTA Buttons */}
        <div ref={ctaRef} className="flex flex-col mt-10 sm:flex-row items-center gap-4 opacity-0">
          <a
            href="#cta"
            id="hero-cta-primary"
            className="group relative px-8 py-4 text-base font-semibold text-white rounded-full bg-gradient-to-r from-verse-600 to-verse-500 hover:from-verse-500 hover:to-verse-400 transition-all duration-300 hover:shadow-[0_0_40px_-8px_rgba(92,124,250,0.5)] active:scale-[0.97]"
          >
            <span className="relative z-10 flex items-center gap-2">
              Start Building Free
              <svg
                className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </span>
          </a>
          <a
            href="#about"
            id="hero-cta-secondary"
            className="group px-8 py-4 text-base font-semibold text-text-secondary hover:text-text-primary rounded-full border border-border hover:border-border-hover transition-all duration-300 hover:bg-surface-hover"
          >
            <span className="flex items-center gap-2">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z" />
              </svg>
              Watch Demo
            </span>
          </a>
        </div>
      </div>

      {/* Bottom fade to surface */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-surface to-transparent z-20" />

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 animate-bounce">
        <span className="text-xs text-text-muted tracking-widest uppercase">Scroll</span>
        <div className="w-5 h-8 rounded-full border-2 border-text-muted/30 flex items-start justify-center p-1">
          <div className="w-1 h-2 bg-verse-400 rounded-full animate-pulse" />
        </div>
      </div>

      {/* Watermark Cover - Typewriter Text */}
      <div className="absolute bottom-6 right-6 z-30 px-6 py-3 rounded-2xl glass border border-white/10 backdrop-blur-xl shadow-2xl flex items-center gap-3 group hover:border-verse-500/50 transition-all duration-500">
        <div className="w-2 h-2 rounded-full bg-verse-500 animate-pulse" />
        <span className="text-sm font-medium text-verse-300 font-mono tracking-tight">
          {displayedText}
          <span className="w-1.5 h-4 inline-block bg-verse-400 ml-1 animate-caret" />
        </span>
      </div>
    </section>
  )
}
