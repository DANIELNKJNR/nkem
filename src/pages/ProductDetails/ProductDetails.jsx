import { useState } from 'react'
import { Link, useParams } from 'react-router'
import Container from '../../components/ui/Container'
import Button from '../../components/ui/Button'
import ProductGallery from '../../components/products/ProductGallery'
import ProductCard from '../../components/products/ProductCard'
import NotFound from '../NotFound/NotFound'
import { useAsync } from '../../hooks/useAsync'
import { getProductBySlug, getProducts } from '../../services/api/products'
import { formatPrice } from '../../utils/format'
import { useDispatch } from 'react-redux'
import { addItem } from '../../features/cart/cartSlice'

function ProductView({ product }) {
  const [color, setColor] = useState(product.colors[0].name)
  const [size, setSize] = useState('')
  const [note, setNote] = useState('')
  const dispatch = useDispatch()
  
  const { data: related } = useAsync(
    () => getProducts({ category: product.category }),
    [product.category],
  )
  const more = (related ?? []).filter((p) => p.id !== product.id).slice(0, 4)

    function handleAdd() {
    if (!size) {
      setNote('Please choose a size.')
      return
    }
    dispatch(
      addItem({
        productId: product.id,
        slug: product.slug,
        name: product.name,
        price: product.price,
        image: product.image,
        color,
        size,
      }),
    )
    setNote(`Added to your bag: ${product.name}, ${color}, size ${size}.`)
  }

  return (
    <Container>
      <nav aria-label="Breadcrumb" className="mb-8 text-xs uppercase tracking-[0.25em] text-obsidian/60">
        <Link to="/shop" className="hover:text-obsidian">Shop</Link>
        <span className="mx-2">/</span>
        <Link to={`/shop/${product.category}`} className="hover:text-obsidian">{product.category}</Link>
      </nav>

      <div className="grid gap-10 md:grid-cols-12 md:gap-14">
        <div className="md:col-span-7">
          <ProductGallery images={product.gallery} name={product.name} />
        </div>

        <div className="self-start md:sticky md:top-32 md:col-span-5">
          <h1 className="font-serif text-5xl leading-none md:text-6xl">{product.name}</h1>
          <p className="mt-4 text-xl">{formatPrice(product.price)}</p>
          <p className="mt-6 max-w-md leading-relaxed text-obsidian/75">{product.description}</p>

          <fieldset className="mt-10">
            <legend className="text-[11px] uppercase tracking-[0.25em] text-obsidian/60">
              Colour: <span className="text-obsidian">{color}</span>
            </legend>
            <div className="mt-3 flex gap-3">
              {product.colors.map((c) => (
                <button
                  key={c.name}
                  onClick={() => setColor(c.name)}
                  aria-label={c.name}
                  aria-pressed={color === c.name}
                  style={{ backgroundColor: c.hex }}
                  className={`h-9 w-9 rounded-full border border-obsidian/30 outline-offset-4 ${
                    color === c.name ? 'outline-2 outline-obsidian' : ''
                  }`}
                />
              ))}
            </div>
          </fieldset>

          <fieldset className="mt-8">
            <legend className="text-[11px] uppercase tracking-[0.25em] text-obsidian/60">Size</legend>
            <div className="mt-3 flex flex-wrap gap-2">
              {product.sizes.map((s) => (
                <button
                  key={s}
                  onClick={() => {
                    setSize(s)
                    setNote('')
                  }}
                  aria-pressed={size === s}
                  className={`h-11 min-w-11 border px-3 text-sm transition-colors ${
                    size === s ? 'border-obsidian bg-obsidian text-ivory' : 'border-obsidian/30 hover:border-obsidian'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </fieldset>

          <Button onClick={handleAdd} className="mt-10 w-full">Add to bag</Button>
          <p role="status" className="mt-4 min-h-6 text-sm text-earth">{note}</p>
        </div>
      </div>

      {more.length > 0 && (
        <section className="mt-28">
          <h2 className="mb-10 font-serif text-4xl md:text-5xl">You may also like</h2>
          <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-4 md:gap-x-8">
            {more.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </Container>
  )
}

export default function ProductDetails() {
  const { slug } = useParams()
  const { data: product, loading } = useAsync(() => getProductBySlug(slug), [slug])

  if (loading) {
    return (
      <Container>
        <div className="grid gap-10 md:grid-cols-12">
          <div className="aspect-[3/4] animate-pulse bg-obsidian/10 md:col-span-7" />
          <div className="h-64 animate-pulse bg-obsidian/10 md:col-span-5" />
        </div>
      </Container>
    )
  }

  if (!product) return <NotFound />

  // key makes React rebuild the selections when you move to a different product
  return <ProductView key={product.id} product={product} />
}