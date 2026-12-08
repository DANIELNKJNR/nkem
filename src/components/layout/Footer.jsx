import { Link } from 'react-router'
import Logo from '../common/Logo'
import Container from '../ui/Container'

const columns = [
  {
    title: 'Shop',
    links: [
      { label: 'All products', to: '/shop' },
      { label: 'Men', to: '/shop/men' },
      { label: 'Women', to: '/shop/women' },
      { label: 'Unisex', to: '/shop/unisex' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About', to: '/about' },
      { label: 'Collections', to: '/collections' },
      { label: 'Contact', to: '/contact' },
    ],
  },
  {
    title: 'Account',
    links: [
      { label: 'Login', to: '/login' },
      { label: 'Wishlist', to: '/wishlist' },
      { label: 'Cart', to: '/cart' },
    ],
  },
]

export default function Footer() {
  return (
    <footer className="bg-obsidian pt-20 pb-8 text-ivory">
      <Container>
        <div className="grid gap-14 md:grid-cols-12">
          <div className="md:col-span-5">
            <Logo className="text-3xl" />
            <p className="mt-6 font-serif text-2xl italic text-gold">Wear Your Identity.</p>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 md:col-span-7">
            {columns.map((col) => (
              <nav key={col.title} aria-label={col.title}>
                <h3 className="text-[11px] uppercase tracking-[0.3em] text-ivory/50">{col.title}</h3>
                <ul className="mt-5 space-y-3">
                  {col.links.map((l) => (
                    <li key={l.to}>
                      <Link to={l.to} className="text-sm transition-colors hover:text-gold">
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>

        <div className="mt-20 flex flex-col gap-2 border-t border-ivory/15 pt-6 text-xs text-ivory/50 md:flex-row md:justify-between">
          <p>© {new Date().getFullYear()} NKEM. All rights reserved.</p>
          <p>Contemporary African fashion.</p>
        </div>
      </Container>
    </footer>
  )
}