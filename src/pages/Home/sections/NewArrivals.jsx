import Container from '../../../components/ui/Container'
import Button from '../../../components/ui/Button'
import Reveal from '../../../components/common/Reveal'
import ProductCard from '../../../components/products/ProductCard'
import { useAsync } from '../../../hooks/useAsync'
import { getProducts } from '../../../services/api/products'

export default function NewArrivals() {
  const { data, loading } = useAsync(() => getProducts({ sort: 'newest' }), [])
  const items = (data ?? []).filter((p) => p.isNew).slice(0, 4)

  return (
    <section className="bg-obsidian py-24 text-ivory md:py-36">
      <Container>
        <Reveal className="mb-12 flex items-end justify-between gap-6">
          <div>
            <p className="text-[11px] uppercase tracking-[0.3em] text-gold">Just landed</p>
            <h2 className="mt-3 font-serif text-5xl leading-none md:text-7xl">New arrivals</h2>
          </div>
          <Button variant="outline" to="/shop" className="hidden md:inline-flex">
            Shop all
          </Button>
        </Reveal>
      </Container>

      <div className="flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-4 md:mx-auto md:grid md:max-w-7xl md:grid-cols-4 md:gap-8 md:overflow-visible md:px-10">
        {loading
          ? Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="aspect-[3/4] w-[72%] shrink-0 animate-pulse bg-ivory/10 sm:w-[45%] md:w-auto" />
            ))
          : items.map((p, i) => (
              <Reveal key={p.id} delay={i * 0.08} className="w-[72%] shrink-0 snap-start sm:w-[45%] md:w-auto">
                <ProductCard product={p} />
              </Reveal>
            ))}
      </div>

      <Container className="mt-12 md:hidden">
        <Button variant="outline" to="/shop" className="w-full">Shop all</Button>
      </Container>
    </section>
  )
}