import { createSlice } from '@reduxjs/toolkit'

const cartSlice = createSlice({
  name: 'cart',
  initialState: { items: [] },
  reducers: {
    addItem(state, action) {
      const item = action.payload
      const key = `${item.productId}|${item.color}|${item.size}`
      const existing = state.items.find((i) => i.key === key)

      if (existing) {
        existing.quantity += 1
      } else {
        state.items.push({ ...item, key, quantity: 1 })
      }
    },
    setQuantity(state, action) {
      const { key, quantity } = action.payload
      if (quantity < 1) {
        state.items = state.items.filter((i) => i.key !== key)
      } else {
        const item = state.items.find((i) => i.key === key)
        if (item) item.quantity = Math.min(quantity, 10)
      }
    },
    removeItem(state, action) {
      state.items = state.items.filter((i) => i.key !== action.payload)
    },
  },
})

export const { addItem, setQuantity, removeItem } = cartSlice.actions
export default cartSlice.reducer

export const selectCartItems = (state) => state.cart.items
export const selectCartCount = (state) =>
  state.cart.items.reduce((sum, i) => sum + i.quantity, 0)
export const selectCartSubtotal = (state) =>
  state.cart.items.reduce((sum, i) => sum + i.price * i.quantity, 0)