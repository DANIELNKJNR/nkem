import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Logo from '../../../components/common/Logo'
import SmartImage from '../../../components/common/SmartImage'
import Button from '../../../components/ui/Button'
import { images } from '../../../data/images'

gsap.registerPlugin(ScrollTrigger)

const headline = ['Wear', 'Your', 'Identity.']

export default function Hero() {
  const root = useRef(null)

  useLayoutEffect(() => {
    const mm = gsap.matchMedia()

    // Entrance timeline (skipped if the user prefers reduced motion)
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap
        .timeline({ defaults: { ease: 'power4.out' } })
        .from('.hero-img', { scale: 1.2, duration: 2.4 }, 0)
        .from('.hero-word', { yPercent: 110, duration: 1.2, stagger: 0.12 }, 0.9)
        .from('.hero-fade', { autoAlpha: 0, y: 20, duration: 1, stagger: 0.15 }, 1.7)
    }, root)

    // Parallax only on larger screens, to keep phones smooth
    mm.add('(min-width: 768px) and (prefers-reduced-motion: no-preference)', () => {
      gsap.to('.hero-parallax', {
        yPercent: 12,
        ease: 'none',
        scrollTrigger: {
          trigger: root.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      })
    }, root)

    return () => mm.revert()
  }, [])

  return (
    <section ref={root} className="relative h-svh min-h-[560px] overflow-hidden bg-obsidian text-ivory">
      {/* Image layer: parallax wrapper moves, inner wrapper scales */}
      <div className="hero-parallax absolute inset-x-0 -top-[15%] h-[115%]">
        <div className="hero-img h-full w-full">
          <SmartImage
            image={images.hero.home}
            priority
            className="h-full w-full object-cover object-[65%_center]"
          />
        </div>
      </div>

      {/* Scrim so text stays readable on any photo */}
      <div className="absolute inset-0 bg-linear-to-t from-obsidian/85 via-obsidian/20 to-obsidian/40" />

      <div className="relative z-10 mx-auto flex h-full max-w-7xl flex-col justify-end px-5 pb-14 md:px-10 md:pb-20">
        <div className="grid items-end gap-10 md:grid-cols-12">
          <div className="md:col-span-8">
            <Logo animate className="mb-6 text-xl md:text-2xl" />
            <h1 className="font-serif text-6xl font-medium leading-[0.9] sm:text-7xl md:text-8xl lg:text-9xl">
              {headline.map((word, i) => (
                <span key={word} className="block overflow-hidden pb-[0.12em]">
                  <span
                    className={`hero-word block ${i === 2 ? 'italic text-gold' : ''}`}
                  >
                    {word}
                  </span>
                </span>
              ))}
            </h1>
          </div>

          <div className="hero-fade md:col-span-4 md:pb-3">
            <p className="max-w-sm text-sm leading-relaxed text-ivory/80">
              Modern silhouettes shaped by African culture. Clothing for men and
              women, made to be worn every day.
            </p>
            <Button variant="light" to="/collections" className="mt-8">
              Explore Collection
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}