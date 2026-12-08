import { useState } from 'react'
import { images } from '../../data/images'

export default function SmartImage({ image, priority = false, className = '' }) {
  const [failed, setFailed] = useState(false)

  return (
    <img
      src={failed ? images.placeholder : image.src}
      alt={image.alt}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : 'auto'}
      decoding="async"
      onError={() => setFailed(true)}
      className={className}
    />
  )
}