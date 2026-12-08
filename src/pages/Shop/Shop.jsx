import { NavLink, useParams, useSearchParams } from 'react-router'
import { Search } from 'lucide-react'
import Container from '../../components/ui/Container'
import Button from '../../components/ui/Button'
import ProductCard from '../../components/products/ProductCard'
import NotFound from '../NotFound/NotFound'
import { useAsync } from '../../hooks/useAsync'
import { getProducts } from '../../services/api/products'

const categories = ['men', 'women', 'unisex']
const sizeOptions = ['XS', 'S', 'M', 'L', 'XL']
const sortOptions = [
  { value: 'featured', label: 'Featured' },
  { value: 'newest', label: 'Newest' },
  { value: 'price-asc', label: 'Price: low to high' },
  { value: 'price-desc', label: 'Price: high to low' },
]

const tabClass = ({ isActive }) =>
  `pb-1 text-xs uppercase tracking-[0.25em] transition-colors hover:text-earth ${
    isActive ? 'border-b border-obsidian' : 'text-obsidian/50'
  }`

export default function Shop() {
  const { category } = useParams()
  const [params, setParams] = useSearchParams()

  const query = params.get('q') ?? ''
  const size = params.get('size') ?? ''
  const sort = params.get('sort') ?? 'featured'

  const { data: items, loading, error } = useAsync(
    () => getProducts({ category, query, size, sort }),
    [category, query, size, sort],
  )

  if (category && !categories.includes(category)) return <NotFound />

  function setParam(key, value) {
    const next = new URLSearchParams(params)
    if (value) next.set(key, value)
    else next.delete(key)
    setParams(next, { replace: true })
  }

  const title = category ? category[0].toUpperCase() + category.slice(1) : 'Shop all'
  const hasFilters = query || size || sort !== 'featured'

  return (
    <Container>
      <header className="mb-10 md:mb-14">
        <p className="text-[11px] uppercase tracking-[0.3em] text-earth">The collection</p>
        <h1 className="mt-3 font-serif text-5xl leading-none md:text-8xl">{title}</h1>
      </header>

      <nav aria-label="Categories" className="flex gap-8">
        <NavLink to="/shop" end className={tabClass}>All</NavLink>
        {categories.map((c) => (
          <NavLink key={c} to={`/shop/${c}`} className={tabClass}>
            {c}
          </NavLink>
        ))}
      </nav>

      <div className="mt-8 grid gap-6 border-y border-obsidian/15 py-6 md:grid-cols-12 md:items-center">
        <div className="relative md:col-span-4">
          <label htmlFor="shop-search" className="sr-only">Search products</label>
          <Search size={16} className="pointer-events-none absolute left-0 top-1/2 -translate-y-1/2 text-obsidian/50" />
          <input
            id="shop-search"
            type="search"
            value={query}
            onChange={(e) => setParam('q', e.target.value)}
            placeholder="Search"
            className="w-full border-b border-obsidian/30 bg-transparent py-2 pl-7 text-sm outline-none focus:border-gold"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2 md:col-span-5">
          <span className="mr-2 text-[11px] uppercase tracking-[0.25em] text-obsidian/50">Size</span>
          {sizeOptions.map((s) => (
            <button
              key={s}
              onClick={() => setParam('size', size === s ? '' : s)}
              aria-pressed={size === s}
              className={`h-9 min-w-9 border px-2 text-xs transition-colors ${
                size === s ? 'border-obsidian bg-obsidian text-ivory' : 'border-obsidian/30 hover:border-obsidian'
              }`}
            >
              {s}
            </button>
          ))}
        </div>

        <div className="md:col-span-3 md:justify-self-end">
          <label htmlFor="shop-sort" className="sr-only">Sort by</label>
          <select
            id="shop-sort"
            value={sort}
            onChange={(e) => setParam('sort', e.target.value === 'featured' ? '' : e.target.value)}
            className="border-b border-obsidian/30 bg-transparent py-2 text-sm outline-none focus:border-gold"
          >
            {sortOptions.map((o) => (
              <option key={o.value} value={o.value}>{o.label}</option>
            ))}
          </select>
        </div>
      </div>

      <p className="mt-6 text-sm text-obsidian/60" role="status">
        {loading ? 'Loading…' : `${items?.length ?? 0} pieces`}
      </p>

      {error && <p className="mt-10">Something went wrong loading products. Please try again.</p>}

      {loading && (
        <div className="mt-6 grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 lg:grid-cols-4 md:gap-x-8">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="aspect-[3/4] animate-pulse bg-obsidian/10" />
          ))}
        </div>
      )}

      {!loading && items?.length === 0 && (
        <div className="py-20 text-center">
          <p className="font-serif text-3xl">Nothing matches that search.</p>
          <Button variant="outline" onClick={() => setParams({})} className="mt-8">
            Clear filters
          </Button>
        </div>
      )}

      {!loading && items?.length > 0 && (
        <div className="mt-6 grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 lg:grid-cols-4 md:gap-x-8">
          {items.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}

      {hasFilters && !loading && items?.length > 0 && (
        <div className="mt-12 text-center">
          <Button variant="outline" onClick={() => setParams({})}>Clear filters</Button>
        </div>
      )}
    </Container>
  )
}