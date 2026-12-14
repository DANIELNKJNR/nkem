import { createSlice } from '@reduxjs/toolkit'

const wishlistSlice = createSlice({
  name: 'wishlist',
  initialState: { ids: [] },
  reducers: {
    toggleWishlist(state, action) {
      const index = state.ids.indexOf(action.payload)
      if (index === -1) {
        state.ids.push(action.payload)
      } else {
        state.ids.splice(index, 1)
      }
    },
  },
})

export const { toggleWishlist } = wishlistSlice.actions
export default wishlistSlice.reducer

export const selectWishlistIds = (state) => state.wishlist.ids
export const selectWishlistCount = (state) => state.wishlist.ids.length
export const selectIsWishlisted = (state, id) => state.wishlist.ids.includes(id)