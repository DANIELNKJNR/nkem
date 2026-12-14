import { Heart } from 'lucide-react'
import { useDispatch, useSelector } from 'react-redux'
import { selectIsWishlisted, toggleWishlist } from '../../features/wishlist/wishlistSlice'

export default function WishlistButton({ productId, className = '' }) {
  const dispatch = useDispatch()
  const active = useSelector((state) => selectIsWishlisted(state, productId))

  return (
    <button
      onClick={() => dispatch(toggleWishlist(productId))}
      aria-pressed={active}
      aria-label={active ? 'Remove from wishlist' : 'Add to wishlist'}
      className={`flex h-9 w-9 items-center justify-center bg-ivory/90 text-obsidian transition-colors hover:bg-gold ${className}`}
    >
      <Heart size={16} fill={active ? 'currentColor' : 'none'} />
    </button>
  )
}