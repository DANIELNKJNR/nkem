import Container from '../../../components/ui/Container'
import Button from '../../../components/ui/Button'
import Reveal from '../../../components/common/Reveal'
import SmartImage from '../../../components/common/SmartImage'
import { images } from '../../../data/images'

export default function BrandIntro() {
  return (
    <section className="bg-ivory py-24 md:py-40">
      <Container className="grid items-center gap-14 md:grid-cols-12 md:gap-10">
        <Reveal className="md:col-span-5 md:col-start-1">
          <div className="aspect-[4/5] overflow-hidden">
            <SmartImage image={images.brand.story} className="h-full w-full object-cover" />
          </div>
        </Reveal>

        <div className="md:col-span-6 md:col-start-7">
          <Reveal>
            <p className="text-[11px] uppercase tracking-[0.3em] text-earth">The label</p>
            <h2 className="mt-4 font-serif text-4xl leading-[1.05] md:text-6xl">
              Clothing that celebrates individuality and confidence.
            </h2>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="mt-8 max-w-lg leading-relaxed text-obsidian/75">
              NKEM is a contemporary African fashion label bringing together
              modern silhouettes, cultural influences and accessible luxury.
              Each piece is designed to move between a working day and an
              evening out.
            </p>
            <Button variant="solid" to="/about" className="mt-10">Our story</Button>
          </Reveal>
        </div>
      </Container>
    </section>
  )
}