import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const logos = [
  { name: 'Stripe', svg: (
    <svg viewBox="0 0 120 28" fill="currentColor" className="h-6 opacity-40 hover:opacity-80 transition-opacity duration-300">
      <path d="M14.5 4.75c-3.5 0-5.9 1.8-5.9 4.7 0 3.7 5.4 4.2 5.4 6.3 0 .8-.7 1.3-1.8 1.3-1.6 0-3.6-.8-5.2-1.8l-1.5 3.6c1.8 1.1 4.1 1.9 6.6 1.9 3.7 0 6.2-1.8 6.2-4.8 0-3.9-5.4-4.4-5.4-6.4 0-.7.6-1.2 1.6-1.2 1.2 0 3 .5 4.3 1.4l1.4-3.5c-1.6-.9-3.5-1.5-5.7-1.5zm15.2.3l-1.5.3-5.4 16.7h4.2l1.1-3.4h5l.6 3.4h3.8L33.8 5.05h-4.1zm.8 5.25l1.6 7.2h-3.5l1.9-7.2zM43 5.05l-7.3 17h4.3l1.1-2.9h5.2l.4 2.9h4L47.4 5.05H43zm1.4 4.65l1.8 6.1h-3.5l1.7-6.1zM62 5.05c-1.5 0-2.8.7-3.6 1.9l.3-1.7h-4l-3.2 16.8h4.2l1.7-9c.5-2.3 1.9-3 3-3 1 0 1.6.6 1.6 1.7 0 .3 0 .7-.1 1l-1.8 9.3h4.2l2-10.1c.1-.6.2-1.3.2-1.9 0-3-1.7-4.9-4.5-4.9zm17.3 0c-4.3 0-7.3 4-7.3 8.5 0 3.4 2.1 5.8 5.7 5.8 1.5 0 3-.4 4.6-1.5l-1.3-3c-1 .7-2 1-2.9 1-1.5 0-2.3-.9-2.3-2.3 0-2.5 1.6-5.5 4-5.5.8 0 1.5.3 2 .7l2-3.2c-1.2-.9-2.7-1.5-4.5-1.5z"/>
    </svg>
  )},
  { name: 'Vercel', svg: (
    <svg viewBox="0 0 76 24" fill="currentColor" className="h-5 opacity-40 hover:opacity-80 transition-opacity duration-300">
      <path d="M37.5 0L75 24H0L37.5 0z" transform="scale(0.32) translate(0, 12)"/>
      <text x="16" y="18" fontSize="14" fontWeight="600" fontFamily="Inter, sans-serif" className="fill-current">Vercel</text>
    </svg>
  )},
  { name: 'Linear', svg: (
    <svg viewBox="0 0 100 24" fill="currentColor" className="h-5 opacity-40 hover:opacity-80 transition-opacity duration-300">
      <text x="0" y="18" fontSize="16" fontWeight="600" fontFamily="Inter, sans-serif" letterSpacing="-0.5" className="fill-current">Linear</text>
    </svg>
  )},
  { name: 'Notion', svg: (
    <svg viewBox="0 0 100 24" fill="currentColor" className="h-5 opacity-40 hover:opacity-80 transition-opacity duration-300">
      <text x="0" y="18" fontSize="16" fontWeight="600" fontFamily="Inter, sans-serif" letterSpacing="-0.5" className="fill-current">Notion</text>
    </svg>
  )},
  { name: 'Figma', svg: (
    <svg viewBox="0 0 100 24" fill="currentColor" className="h-5 opacity-40 hover:opacity-80 transition-opacity duration-300">
      <text x="0" y="18" fontSize="16" fontWeight="600" fontFamily="Inter, sans-serif" letterSpacing="-0.5" className="fill-current">Figma</text>
    </svg>
  )},
  { name: 'Raycast', svg: (
    <svg viewBox="0 0 100 24" fill="currentColor" className="h-5 opacity-40 hover:opacity-80 transition-opacity duration-300">
      <text x="0" y="18" fontSize="16" fontWeight="600" fontFamily="Inter, sans-serif" letterSpacing="-0.5" className="fill-current">Raycast</text>
    </svg>
  )},
]

export default function LogoCloud() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.logo-item',
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.08,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 85%',
          },
        }
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className="relative py-20 border-t border-border">
      <div className="max-w-7xl mx-auto px-6">
        <p className="text-center text-xs font-medium tracking-[0.2em] uppercase text-text-muted mb-12">
          Trusted by teams at world-class companies
        </p>
        <div className="flex flex-wrap items-center justify-center gap-x-16 gap-y-8">
          {logos.map((logo) => (
            <div key={logo.name} className="logo-item text-text-secondary">
              {logo.svg}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
