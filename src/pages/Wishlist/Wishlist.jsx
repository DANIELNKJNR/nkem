import { useSelector } from 'react-redux'
import Container from '../../components/ui/Container'
import Button from '../../components/ui/Button'
import ProductCard from '../../components/products/ProductCard'
import { useAsync } from '../../hooks/useAsync'
import { getProducts } from '../../services/api/products'
import { selectWishlistIds } from '../../features/wishlist/wishlistSlice'

export default function Wishlist() {
  const ids = useSelector(selectWishlistIds)
  const { data, loading } = useAsync(() => getProducts(), [])
  const saved = (data ?? []).filter((p) => ids.includes(p.id))

  return (
    <Container>
      <h1 className="font-serif text-5xl md:text-7xl">Wishlist</h1>

      {ids.length === 0 ? (
        <div className="py-16 text-center">
          <p className="font-serif text-3xl">Nothing saved yet.</p>
          <p className="mt-4 text-obsidian/70">Tap the heart on any piece to save it here.</p>
          <Button to="/shop" className="mt-10">Browse the shop</Button>
        </div>
      ) : loading ? (
        <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-4">
          {ids.map((id) => (
            <div key={id} className="aspect-[3/4] animate-pulse bg-obsidian/10" />
          ))}
        </div>
      ) : (
        <div className="mt-12 grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-4 md:gap-x-8">
          {saved.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </Container>
  )
}