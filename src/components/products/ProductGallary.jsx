import { useState } from 'react'
import SmartImage from '../common/SmartImage'

export default function ProductGallery({ images, name }) {
  const [active, setActive] = useState(0)

  return (
    <div>
      <div className="aspect-[3/4] overflow-hidden bg-obsidian/5">
        {/* key resets the image's fallback state whenever the picture changes */}
        <SmartImage
          key={images[active]}
          image={{ src: images[active], alt: `${name}, view ${active + 1}` }}
          priority
          className="h-full w-full object-cover"
        />
      </div>

      {images.length > 1 && (
        <div className="mt-3 flex gap-3">
          {images.map((src, i) => (
            <button
              key={src}
              onClick={() => setActive(i)}
              aria-label={`Show view ${i + 1}`}
              aria-current={i === active}
              className={`aspect-[3/4] w-20 overflow-hidden border transition-opacity ${
                i === active ? 'border-obsidian' : 'border-transparent opacity-60 hover:opacity-100'
              }`}
            >
              <SmartImage image={{ src, alt: '' }} className="h-full w-full object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}