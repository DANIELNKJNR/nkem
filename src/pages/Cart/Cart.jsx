import { Link } from 'react-router'
import { useDispatch, useSelector } from 'react-redux'
import { Minus, Plus, X } from 'lucide-react'
import Container from '../../components/ui/Container'
import Button from '../../components/ui/Button'
import SmartImage from '../../components/common/SmartImage'
import {
  removeItem,
  setQuantity,
  selectCartItems,
  selectCartSubtotal,
} from '../../features/cart/cartSlice'
import { formatPrice } from '../../utils/format'

export default function Cart() {
  const dispatch = useDispatch()
  const items = useSelector(selectCartItems)
  const subtotal = useSelector(selectCartSubtotal)

  if (items.length === 0) {
    return (
      <Container className="py-16 text-center">
        <h1 className="font-serif text-5xl md:text-7xl">Your bag is empty</h1>
        <Button to="/shop" className="mt-10">Continue shopping</Button>
      </Container>
    )
  }

  return (
    <Container>
      <h1 className="font-serif text-5xl md:text-7xl">Your bag</h1>

      <div className="mt-12 grid gap-12 md:grid-cols-12 md:gap-16">
        <ul className="divide-y divide-obsidian/15 border-y border-obsidian/15 md:col-span-8">
          {items.map((item) => (
            <li key={item.key} className="flex gap-5 py-6">
              <Link to={`/products/${item.slug}`} className="w-24 shrink-0 md:w-32">
                <div className="aspect-[3/4] overflow-hidden bg-obsidian/5">
                  <SmartImage
                    image={{ src: item.image, alt: item.name }}
                    className="h-full w-full object-cover"
                  />
                </div>
              </Link>

              <div className="flex flex-1 flex-col justify-between">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h2 className="font-serif text-2xl leading-tight">{item.name}</h2>
                    <p className="mt-1 text-sm text-obsidian/60">
                      {item.color} · Size {item.size}
                    </p>
                  </div>
                  <button
                    onClick={() => dispatch(removeItem(item.key))}
                    aria-label={`Remove ${item.name}`}
                    className="hover:text-terracotta"
                  >
                    <X size={18} />
                  </button>
                </div>

                <div className="mt-4 flex items-center justify-between">
                  <div className="flex items-center border border-obsidian/30">
                    <button
                      onClick={() => dispatch(setQuantity({ key: item.key, quantity: item.quantity - 1 }))}
                      aria-label="Decrease quantity"
                      className="flex h-9 w-9 items-center justify-center hover:bg-obsidian/5"
                    >
                      <Minus size={14} />
                    </button>
                    <span className="w-8 text-center text-sm">{item.quantity}</span>
                    <button
                      onClick={() => dispatch(setQuantity({ key: item.key, quantity: item.quantity + 1 }))}
                      aria-label="Increase quantity"
                      className="flex h-9 w-9 items-center justify-center hover:bg-obsidian/5"
                    >
                      <Plus size={14} />
                    </button>
                  </div>
                  <p>{formatPrice(item.price * item.quantity)}</p>
                </div>
              </div>
            </li>
          ))}
        </ul>

        <aside className="self-start bg-obsidian p-8 text-ivory md:col-span-4">
          <h2 className="text-[11px] uppercase tracking-[0.3em] text-gold">Summary</h2>
          <div className="mt-6 flex justify-between">
            <span>Subtotal</span>
            <span>{formatPrice(subtotal)}</span>
          </div>
          <p className="mt-2 text-xs text-ivory/60">Shipping is calculated at checkout.</p>
          <Button variant="light" to="/checkout" className="mt-8 w-full">Checkout</Button>
        </aside>
      </div>
    </Container>
  )
}