import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { DottedSurface } from './ui/dotted-surface'

gsap.registerPlugin(ScrollTrigger)

export default function CTA() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.cta-content',
        { y: 60, opacity: 0, scale: 0.97 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
          },
        }
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} id="cta" className="relative py-32">
      <div className="max-w-7xl mx-auto px-6">
        <div className="cta-content relative rounded-3xl overflow-hidden">
          {/* Background Layers */}
          <div className="absolute inset-0 bg-linear-to-br from-verse-900 via-verse-800 to-surface-elevated" />
          
          {/* Dotted Surface background */}
          <DottedSurface className="absolute inset-0 z-0 opacity-40 mix-blend-screen" />
          
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(116,143,252,0.15)_0%,transparent_60%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(204,93,232,0.08)_0%,transparent_60%)]" />
          <div className="absolute inset-0 bg-linear-to-b from-transparent via-transparent to-surface/20 z-1" />

          {/* Border glow */}
          <div className="absolute inset-0 rounded-3xl border border-verse-600/20" />

          {/* Content */}
          <div className="relative px-8 py-20 sm:px-16 sm:py-24 text-center">
            <span className="inline-block text-xs font-semibold tracking-[0.2em] uppercase text-verse-300 mb-6">
              Ready to start?
            </span>
            <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white mb-6">
              Start building the
              <br />
              <span className="text-gradient">future today.</span>
            </h2>
            <p className="max-w-xl mx-auto text-lg text-verse-200/70 mb-10 leading-relaxed">
              Join 2,500+ companies already shipping faster with VerseIt. Free
              tier available — no credit card required.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="#"
                id="cta-start-free"
                className="group px-8 py-4 text-base font-semibold text-verse-900 rounded-2xl bg-white hover:bg-verse-50 transition-all duration-300 hover:shadow-[0_0_40px_-8px_rgba(255,255,255,0.3)] active:scale-[0.97]"
              >
                <span className="flex items-center gap-2">
                  Start Free
                  <svg
                    className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2.5}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </span>
              </a>
              <a
                href="#contact"
                id="cta-talk-sales"
                className="px-8 py-4 text-base font-semibold text-verse-200 rounded-2xl border border-verse-500/30 hover:border-verse-400/50 hover:bg-verse-800/30 transition-all duration-300"
              >
                Talk to Sales
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
