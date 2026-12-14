import { Routes, Route } from 'react-router'
import MainLayout from './components/layout/MainLayout'
import Home from './pages/Home/Home'
import Shop from './pages/Shop/Shop'
import ProductDetails from './pages/ProductDetails/ProductDetails'
import Cart from './pages/Cart/Cart'
import Wishlist from './pages/Wishlist/Wishlist'
import ComingSoon from './pages/ComingSoon/ComingSoon'
import NotFound from './pages/NotFound/NotFound'

const later = [
  'collections',
  'collections/:slug',
  'checkout',
  'about',
  'contact',
  'login',
  'register',
  'account',
]

export default function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route index element={<Home />} />
        <Route path="shop" element={<Shop />} />
        <Route path="shop/:category" element={<Shop />} />
        <Route path="products/:slug" element={<ProductDetails />} />
        <Route path="cart" element={<Cart />} />
        <Route path="wishlist" element={<Wishlist />} />
        {later.map((path) => (
          <Route key={path} path={path} element={<ComingSoon />} />
        ))}
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}