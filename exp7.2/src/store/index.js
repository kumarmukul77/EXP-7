import { configureStore } from '@reduxjs/toolkit';
import cartReducer from './cartSlice';

export const store = configureStore({
  reducer: {
    // This 'cart' key is what `state.cart` refers to in useSelector
    cart: cartReducer,
  },
});