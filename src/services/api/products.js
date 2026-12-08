import { products } from '../../data/products'

// Simulates network time so we build real loading states now.
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

export async function getProducts({ category, query = '', size = '', sort = 'featured' } = {}) {
  await wait(250)
  let list = [...products]

  if (category) list = list.filter((p) => p.category === category)

  const q = query.trim().toLowerCase()
  if (q) {
    list = list.filter(
      (p) => p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q),
    )
  }

  if (size) list = list.filter((p) => p.sizes.includes(size))

  if (sort === 'price-asc') list.sort((a, b) => a.price - b.price)
  if (sort === 'price-desc') list.sort((a, b) => b.price - a.price)
  if (sort === 'newest') list.sort((a, b) => Number(b.isNew) - Number(a.isNew))

  return list
}

export async function getProductBySlug(slug) {
  await wait(250)
  return products.find((p) => p.slug === slug) ?? null
}