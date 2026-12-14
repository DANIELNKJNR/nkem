import { configureStore } from '@reduxjs/toolkit'
import cartReducer from '../features/cart/cartSlice'
import wishlistReducer from '../features/wishlist/wishlistSlice'

const STORAGE_KEY = 'nkem-state-v1'

// Load saved data when the app starts. If it's missing or damaged, start empty.
function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY))
    if (!saved) return undefined
    return {
      cart: { items: Array.isArray(saved.cart?.items) ? saved.cart.items : [] },
      wishlist: { ids: Array.isArray(saved.wishlist?.ids) ? saved.wishlist.ids : [] },
    }
  } catch {
    return undefined
  }
}

export const store = configureStore({
  reducer: {
    cart: cartReducer,
    wishlist: wishlistReducer,
  },
  preloadedState: loadState(),
})

// After every change to the store, save a copy.
store.subscribe(() => {
  try {
    const { cart, wishlist } = store.getState()
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ cart, wishlist }))
  } catch {
    // Storage can be full or blocked. The app still works without saving.
  }
})