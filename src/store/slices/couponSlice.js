import { createSlice } from "@reduxjs/toolkit";

const AVAILABLE_COUPONS = [
  { code: "SAVE10", type: "percentage", value: 10 },
  { code: "SAVE20", type: "percentage", value: 20 },
  { code: "FLAT50", type: "fixed", value: 50 },
  { code: "WELCOME", type: "percentage", value: 15 },
];

const couponSlice = createSlice({
  name: "coupon",
  initialState: {
    appliedCoupon: null,
    discount: 0,
    error: null,
  },
  reducers: {
    applyCoupon: (state, action) => {
      const code = action.payload.code.toUpperCase();
      const cartTotal = action.payload.cartTotal;
      const coupon = AVAILABLE_COUPONS.find((c) => c.code === code);
      if (!coupon) {
        state.error = "Invalid coupon code";
        state.appliedCoupon = null;
        state.discount = 0;
        return;
      }
      state.appliedCoupon = coupon;
      state.error = null;
      if (coupon.type === "percentage") {
        state.discount = (cartTotal * coupon.value) / 100;
      } else {
        state.discount = Math.min(coupon.value, cartTotal);
      }
    },
    removeCoupon: (state) => {
      state.appliedCoupon = null;
      state.discount = 0;
      state.error = null;
    },
    clearCouponError: (state) => {
      state.error = null;
    },
  },
});

export const { applyCoupon, removeCoupon, clearCouponError } =
  couponSlice.actions;

export default couponSlice.reducer;
