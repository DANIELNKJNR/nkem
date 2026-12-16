import { Routes, Route } from 'react-router'
import MainLayout from './components/layout/MainLayout'
import ProtectedRoute from './features/auth/ProtectedRoute'
import Home from './pages/Home/Home'
import Shop from './pages/Shop/Shop'
import ProductDetails from './pages/ProductDetails/ProductDetails'
import Cart from './pages/Cart/Cart'
import Wishlist from './pages/Wishlist/Wishlist'
import Login from './pages/Auth/Login'
import Register from './pages/Auth/Register'
import Account from './pages/Account/Account'
import ComingSoon from './pages/ComingSoon/ComingSoon'
import NotFound from './pages/NotFound/NotFound'

const later = ['collections', 'collections/:slug', 'checkout', 'about', 'contact']

export default function App() {
  return (
    <Routes>
      {/* Immersive pages: no header or footer */}
      <Route path="login" element={<Login />} />
      <Route path="register" element={<Register />} />

      <Route element={<MainLayout />}>
        <Route index element={<Home />} />
        <Route path="shop" element={<Shop />} />
        <Route path="shop/:category" element={<Shop />} />
        <Route path="products/:slug" element={<ProductDetails />} />
        <Route path="cart" element={<Cart />} />
        <Route path="wishlist" element={<Wishlist />} />

        <Route element={<ProtectedRoute />}>
          <Route path="account" element={<Account />} />
        </Route>

        {later.map((path) => (
          <Route key={path} path={path} element={<ComingSoon />} />
        ))}
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}