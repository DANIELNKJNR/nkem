import { Link } from 'react-router'
import SmartImage from '../common/SmartImage'
import { formatPrice } from '../../utils/format'

export default function ProductCard({ product }) {
  return (
    <Link to={`/products/${product.slug}`} className="group block">
      <div className="aspect-[3/4] overflow-hidden bg-obsidian/5">
        <SmartImage
          image={{ src: product.image, alt: product.name }}
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
      </div>
      <div className="mt-4 flex items-start justify-between gap-4">
        <div>
          <p className="text-[11px] uppercase tracking-[0.25em] text-earth">
            {product.category}
          </p>
          <h3 className="mt-1 font-serif text-xl leading-tight">{product.name}</h3>
        </div>
        <p className="pt-1 text-sm">{formatPrice(product.price)}</p>
      </div>
    </Link>
  )
}