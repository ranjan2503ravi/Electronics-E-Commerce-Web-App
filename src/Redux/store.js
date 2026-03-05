import { configureStore } from '@reduxjs/toolkit'
import productReducer from '../Features/ShopCart/productSlice'
import cartReducer from '../Features/ShopCart/cartSlice'

export const store = configureStore({
  reducer: {
    product: productReducer,
    cart: cartReducer,
  },
})
