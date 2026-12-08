import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import SmartImage from '../../../components/common/SmartImage'
import Button from '../../../components/ui/Button'
import { images } from '../../../data/images'

gsap.registerPlugin(ScrollTrigger)

const lines = ['Cut for heat,', 'made for movement.']

export default function Campaign() {
  const root = useRef(null)

  useLayoutEffect(() => {
    const mm = gsap.matchMedia()

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo(
        '.campaign-frame',
        { clipPath: 'inset(12% 8% 12% 8%)' },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          ease: 'none',
          scrollTrigger: { trigger: root.current, start: 'top 85%', end: 'top 15%', scrub: true },
        },
      )
      gsap.fromTo(
        '.campaign-img',
        { scale: 1.25 },
        {
          scale: 1,
          ease: 'none',
          scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: true },
        },
      )
      gsap.from('.campaign-line', {
        yPercent: 110,
        duration: 1.1,
        ease: 'power4.out',
        stagger: 0.12,
        scrollTrigger: { trigger: root.current, start: 'top 40%', once: true },
      })
    }, root)

    return () => mm.revert()
  }, [])

  return (
    <section ref={root} className="relative h-[90svh] min-h-[520px] overflow-hidden bg-obsidian text-ivory">
      <div className="campaign-frame absolute inset-0">
        <div className="campaign-img h-full w-full">
          <SmartImage image={images.campaign.summer} className="h-full w-full object-cover" />
        </div>
      </div>
      <div className="absolute inset-0 bg-obsidian/40" />

      <div className="relative z-10 mx-auto flex h-full max-w-7xl flex-col justify-between px-5 py-12 md:px-10 md:py-16">
        <p className="text-[11px] uppercase tracking-[0.3em] text-gold">Summer Editorial</p>
        <div>
          <h2 className="font-serif text-5xl leading-[0.95] md:text-8xl">
            {lines.map((l, i) => (
              <span key={l} className="block overflow-hidden pb-[0.1em]">
                <span className={`campaign-line block ${i === 1 ? 'italic' : ''}`}>{l}</span>
              </span>
            ))}
          </h2>
          <Button variant="light" to="/collections" className="mt-8">View the campaign</Button>
        </div>
      </div>
    </section>
  )
}