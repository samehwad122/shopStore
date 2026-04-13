import { createSlice } from "@reduxjs/toolkit";

const loadFromStorage = (key, fallback) => {
  try {
    const stored = localStorage.getItem(key);
    return stored ? JSON.parse(stored) : fallback;
  } catch {
    return fallback;
  }
};

const cartSlice = createSlice({
  name: "cart",
  initialState: {
    items: loadFromStorage("cartItems", []),
    wishlist: loadFromStorage("wishlist", []),
  },
  reducers: {
    addToCart: (state, action) => {
      const product = action.payload;
      const exist = state.items.find((item) => item.id === product.id);
      if (exist) {
        exist.qty += 1;
      } else {
        state.items.push({ ...product, qty: 1 });
      }
      localStorage.setItem("cartItems", JSON.stringify(state.items));
    },
    increaseQty: (state, action) => {
      const item = state.items.find((item) => item.id === action.payload);
      if (item) item.qty += 1;
      localStorage.setItem("cartItems", JSON.stringify(state.items));
    },
    decreaseQty: (state, action) => {
      const item = state.items.find((item) => item.id === action.payload);
      if (item && item.qty > 1) item.qty -= 1;
      localStorage.setItem("cartItems", JSON.stringify(state.items));
    },
    removeItem: (state, action) => {
      state.items = state.items.filter((item) => item.id !== action.payload);
      localStorage.setItem("cartItems", JSON.stringify(state.items));
    },
    clearCart: (state) => {
      state.items = [];
      localStorage.setItem("cartItems", JSON.stringify([]));
    },
    toggleWishlist: (state, action) => {
      const id = action.payload;
      if (state.wishlist.includes(id)) {
        state.wishlist = state.wishlist.filter((x) => x !== id);
      } else {
        state.wishlist.push(id);
      }
      localStorage.setItem("wishlist", JSON.stringify(state.wishlist));
    },
  },
});

export const {
  addToCart,
  increaseQty,
  decreaseQty,
  removeItem,
  clearCart,
  toggleWishlist,
} = cartSlice.actions;

export const selectCartTotal = (state) =>
  state.cart.items.reduce((acc, item) => acc + item.price * item.qty, 0);

export default cartSlice.reducer;
