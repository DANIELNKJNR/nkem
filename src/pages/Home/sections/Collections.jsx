import { Link } from 'react-router'
import { ArrowUpRight } from 'lucide-react'
import Container from '../../../components/ui/Container'
import Reveal from '../../../components/common/Reveal'
import SmartImage from '../../../components/common/SmartImage'
import { collections } from '../../../data/collections'

// Different size and offset per card keeps the layout asymmetric
const layout = [
  'md:col-span-7',
  'md:col-span-5 md:mt-28',
  'md:col-span-6 md:col-start-2 md:-mt-10',
]
const ratios = ['aspect-[4/5]', 'aspect-[3/4]', 'aspect-[5/4]']

export default function Collections() {
  return (
    <section className="bg-ivory py-24 md:py-36">
      <Container>
        <Reveal className="mb-14 flex items-end justify-between gap-6">
          <div>
            <p className="text-[11px] uppercase tracking-[0.3em] text-earth">Collections</p>
            <h2 className="mt-3 font-serif text-5xl leading-none md:text-7xl">
              Three ways <span className="italic">in.</span>
            </h2>
          </div>
          <Link to="/collections" className="hidden text-xs uppercase tracking-[0.25em] underline underline-offset-8 hover:text-earth md:block">
            View all
          </Link>
        </Reveal>

        <div className="grid gap-12 md:grid-cols-12 md:gap-x-10">
          {collections.map((c, i) => (
            <Reveal key={c.slug} className={layout[i]} delay={i * 0.1}>
              <Link to={`/collections/${c.slug}`} className="group block">
                <div className={`${ratios[i]} overflow-hidden bg-obsidian/5`}>
                  <SmartImage
                    image={{ src: c.image, alt: c.title }}
                    className="h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105"
                  />
                </div>
                <div className="mt-5 flex items-center justify-between gap-4">
                  <div>
                    <h3 className="font-serif text-3xl">{c.title}</h3>
                    <p className="mt-1 text-sm text-obsidian/70">{c.blurb}</p>
                  </div>
                  <ArrowUpRight className="shrink-0 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" size={24} />
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  )
}