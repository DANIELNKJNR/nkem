import { supabase } from '../supabase/client'

const hexByName = {
  Black: '#0B0B0D',
  Ivory: '#F8F5EE',
  Earth: '#5A3E2B',
  'Deep Green': '#1B3D2E',
  Terracotta: '#B5523C',
}
const sizeOrder = ['XS', 'S', 'M', 'L', 'XL']

// Turns a database row into the shape the pages already expect.
function toProduct(row) {
  const gallery = [...row.product_images]
    .sort((a, b) => a.position - b.position)
    .map((i) => i.path)

  const sizes = [...new Set(row.product_variants.map((v) => v.size))].sort(
    (a, b) => sizeOrder.indexOf(a) - sizeOrder.indexOf(b),
  )
  const colors = [...new Set(row.product_variants.map((v) => v.color))].map((name) => ({
    name,
    hex: hexByName[name] ?? '#999999',
  }))

  return {
    id: row.id,
    slug: row.slug,
    name: row.name,
    description: row.description,
    price: row.price_kobo,
    isNew: row.is_new,
    category: row.categories.slug,
    gallery,
    image: gallery[0] ?? '/images/placeholder.svg',
    sizes,
    colors,
  }
}

export async function getProducts({ category, query = '', size = '', sort = 'featured' } = {}) {
  const variants = size ? 'product_variants!inner(size, color)' : 'product_variants(size, color)'

  let req = supabase
    .from('products')
    .select(
      `id, slug, name, description, price_kobo, is_new,
       categories!inner(slug),
       product_images(path, position),
       ${variants}`,
    )

  if (category) req = req.eq('categories.slug', category)
  if (size) req = req.eq('product_variants.size', size)

  // Remove characters that have a special meaning in the search syntax.
  const q = query.trim().replace(/[,()%*]/g, ' ')
  if (q) req = req.or(`name.ilike.%${q}%,description.ilike.%${q}%`)

  if (sort === 'price-asc') req = req.order('price_kobo', { ascending: true })
  else if (sort === 'price-desc') req = req.order('price_kobo', { ascending: false })
  else if (sort === 'newest') req = req.order('is_new', { ascending: false }).order('id')
  else req = req.order('id')

  const { data, error } = await req
  if (error) throw error
  return data.map(toProduct)
}

export async function getProductBySlug(slug) {
  const { data, error } = await supabase
    .from('products')
    .select(
      `id, slug, name, description, price_kobo, is_new,
       categories!inner(slug),
       product_images(path, position),
       product_variants(size, color)`,
    )
    .eq('slug', slug)
    .maybeSingle()

  if (error) throw error
  return data ? toProduct(data) : null
}