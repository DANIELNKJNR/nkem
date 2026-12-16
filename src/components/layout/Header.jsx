import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router'
import { AnimatePresence, motion } from 'motion/react'
import { useSelector } from 'react-redux'
import { Search, Heart, ShoppingBag, Menu, X, User } from 'lucide-react'
import Logo from '../common/Logo'
import Button from '../ui/Button'
import AnnouncementBar from './AnnouncementBar'
import { useAuth } from '../../features/auth/useAuth'
import { selectCartCount } from '../../features/cart/cartSlice'
import { selectWishlistCount } from '../../features/wishlist/wishlistSlice'

const links = [
  { label: 'Shop', to: '/shop' },
  { label: 'Men', to: '/shop/men' },
  { label: 'Women', to: '/shop/women' },
  { label: 'Collections', to: '/collections' },
  { label: 'About', to: '/about' },
]

function Badge({ count }) {
  if (!count) return null
  return (
    <span className="absolute -right-2 -top-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-gold px-1 text-[10px] font-medium text-obsidian">
      {count}
    </span>
  )
}

export default function Header() {
  const { pathname } = useLocation()
  const isHome = pathname === '/'
  const { user } = useAuth()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const cartCount = useSelector(selectCartCount)
  const wishCount = useSelector(selectWishlistCount)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  const solid = scrolled || open || !isHome

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 text-ivory transition-colors duration-500 ${
          solid ? 'bg-obsidian' : 'bg-transparent'
        }`}
      >
        <AnnouncementBar visible={!scrolled && !open} />

        <div className="mx-auto grid h-16 max-w-7xl grid-cols-3 items-center px-5 md:h-20 md:px-10">
          <div className="flex items-center">
            <button
              className="md:hidden"
              onClick={() => setOpen((o) => !o)}
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
            >
              {open ? <X size={22} /> : <Menu size={22} />}
            </button>

            <nav className="hidden gap-8 md:flex" aria-label="Main">
              {links.slice(0, 3).map((l) => (
                <NavLink
                  key={l.to}
                  to={l.to}
                  className="text-xs uppercase tracking-[0.25em] transition-colors hover:text-gold"
                >
                  {l.label}
                </NavLink>
              ))}
            </nav>
          </div>

          <Link to="/" className="justify-self-center text-lg md:text-xl" aria-label="NKEM home">
            <Logo />
          </Link>

          <div className="flex items-center justify-end gap-5">
            <nav className="mr-3 hidden gap-8 md:flex" aria-label="Secondary">
              {links.slice(3).map((l) => (
                <NavLink
                  key={l.to}
                  to={l.to}
                  className="text-xs uppercase tracking-[0.25em] transition-colors hover:text-gold"
                >
                  {l.label}
                </NavLink>
              ))}
            </nav>
            <button aria-label="Search" className="hidden transition-colors hover:text-gold md:block">
              <Search size={20} />
            </button>
            <Link
              to={user ? '/account' : '/login'}
              aria-label={user ? 'My account' : 'Log in or sign up'}
              className="relative transition-colors hover:text-gold"
            >
              <User size={20} />
              {user && (
                <span className="absolute -right-1 -top-1 h-2 w-2 rounded-full bg-gold" />
              )}
            </Link>
            <Link
              to="/wishlist"
              aria-label={`Wishlist, ${wishCount} items`}
              className="relative hidden transition-colors hover:text-gold md:block"
            >
              <Heart size={20} />
              <Badge count={wishCount} />
            </Link>
            <Link
              to="/cart"
              aria-label={`Cart, ${cartCount} items`}
              className="relative transition-colors hover:text-gold"
            >
              <ShoppingBag size={20} />
              <Badge count={cartCount} />
            </Link>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.nav
            aria-label="Mobile"
            className="fixed inset-0 z-40 bg-obsidian px-5 pt-28 text-ivory md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <ul className="flex flex-col gap-6">
              {links.map((l, i) => (
                <motion.li
                  key={l.to}
                  initial={{ y: 24, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.1 + i * 0.07, duration: 0.5 }}
                >
                  <NavLink
                    to={l.to}
                    onClick={() => setOpen(false)}
                    className="font-serif text-5xl"
                  >
                    {l.label}
                  </NavLink>
                </motion.li>
              ))}
            </ul>

            {!user && (
              <div className="mt-12 flex flex-wrap gap-4">
                <Button variant="light" to="/register" onClick={() => setOpen(false)}>
                  Create account
                </Button>
                <Button variant="outline" to="/login" onClick={() => setOpen(false)}>
                  Log in
                </Button>
              </div>
            )}
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  )
}