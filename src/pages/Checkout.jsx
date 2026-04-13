import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import {
  increaseQty,
  decreaseQty,
  removeItem,
  clearCart,
  selectCartTotal,
} from "../store/slices/cartSlice";
import { applyCoupon, removeCoupon } from "../store/slices/couponSlice";
import { createOrder, confirmPayment } from "../store/slices/orderSlice";

function Checkout() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const cartItems = useSelector((state) => state.cart.items);
  const cartTotal = useSelector(selectCartTotal);
  const user = useSelector((state) => state.auth.user);
  const { appliedCoupon, discount, error: couponError } = useSelector(
    (state) => state.coupon
  );
  const { status: orderStatus } = useSelector((state) => state.orders);

  const [couponCode, setCouponCode] = useState("");
  const [processing, setProcessing] = useState(false);

  const finalTotal = cartTotal - discount;

  const handleApplyCoupon = () => {
    if (couponCode.trim()) {
      dispatch(applyCoupon({ code: couponCode.trim(), cartTotal }));
    }
  };

  const handleRemoveCoupon = () => {
    dispatch(removeCoupon());
    setCouponCode("");
  };

  const handlePayment = async () => {
    if (!user) {
      navigate("/");
      return;
    }
    if (cartItems.length === 0) return;

    setProcessing(true);

    try {
      const orderData = {
        user_id: user.id,
        user_email: user.email,
        user_name: user.name,
        items: cartItems,
        subtotal: cartTotal,
        discount: discount,
        coupon_code: appliedCoupon?.code || null,
        total: finalTotal,
        status: "pending",
        created_at: new Date().toISOString(),
      };

      const result = await dispatch(createOrder(orderData)).unwrap();

      // Simulate payment processing
      await new Promise((resolve) => setTimeout(resolve, 2000));

      // Only after successful payment, confirm the order
      await dispatch(confirmPayment(result.id)).unwrap();

      // Clear cart and coupon after successful payment
      dispatch(clearCart());
      dispatch(removeCoupon());

      // Redirect to thank you page
      navigate("/thank-you");
    } catch {
      setProcessing(false);
    }
  };

  if (!user) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-8 text-center">
        <h2 className="text-2xl font-bold mb-4">Please Login First</h2>
        <p className="text-gray-600 mb-4">
          You need to be logged in to checkout.
        </p>
        <button
          className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 transition"
          onClick={() => navigate("/")}
        >
          Go Back to Shop
        </button>
      </div>
    );
  }

  if (cartItems.length === 0) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-8 text-center">
        <h2 className="text-2xl font-bold mb-4">Your Cart is Empty</h2>
        <button
          className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 transition"
          onClick={() => navigate("/")}
        >
          Continue Shopping
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h2 className="text-2xl font-bold mb-6">Checkout</h2>

      {/* Cart Items */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <h3 className="text-lg font-semibold mb-4">Order Summary</h3>
        {cartItems.map((item) => (
          <div
            key={item.id}
            className="flex items-center justify-between border-b py-3"
          >
            <div className="flex items-center gap-3">
              <img
                src={item.img}
                alt={item.name}
                className="w-16 h-16 object-cover rounded"
              />
              <div>
                <h4 className="font-medium">{item.name}</h4>
                <p className="text-gray-500 text-sm">{item.price} EGP</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button
                className="border border-gray-300 rounded px-2 py-0.5 hover:bg-gray-100"
                onClick={() => dispatch(decreaseQty(item.id))}
              >
                -
              </button>
              <span className="px-2">{item.qty}</span>
              <button
                className="border border-gray-300 rounded px-2 py-0.5 hover:bg-gray-100"
                onClick={() => dispatch(increaseQty(item.id))}
              >
                +
              </button>
              <button
                className="text-red-600 ml-2 hover:text-red-800"
                onClick={() => dispatch(removeItem(item.id))}
              >
                Remove
              </button>
            </div>
            <span className="font-semibold">
              {(item.price * item.qty).toFixed(2)} EGP
            </span>
          </div>
        ))}
      </div>

      {/* Coupon Section */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <h3 className="text-lg font-semibold mb-4">Coupon Code</h3>
        {appliedCoupon ? (
          <div className="flex items-center justify-between bg-green-50 border border-green-300 rounded p-3">
            <div>
              <span className="font-medium text-green-700">
                {appliedCoupon.code}
              </span>
              <span className="text-green-600 ml-2">
                (-{appliedCoupon.type === "percentage"
                  ? `${appliedCoupon.value}%`
                  : `${appliedCoupon.value} EGP`})
              </span>
            </div>
            <button
              className="text-red-600 hover:text-red-800 text-sm"
              onClick={handleRemoveCoupon}
            >
              Remove
            </button>
          </div>
        ) : (
          <div className="flex gap-2">
            <input
              type="text"
              className="flex-1 border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter coupon code"
              value={couponCode}
              onChange={(e) => setCouponCode(e.target.value)}
            />
            <button
              className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
              onClick={handleApplyCoupon}
            >
              Apply
            </button>
          </div>
        )}
        {couponError && (
          <p className="text-red-600 text-sm mt-2">{couponError}</p>
        )}
      </div>

      {/* Total */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <div className="flex justify-between mb-2">
          <span className="text-gray-600">Subtotal:</span>
          <span>{cartTotal.toFixed(2)} EGP</span>
        </div>
        {discount > 0 && (
          <div className="flex justify-between mb-2 text-green-600">
            <span>Discount:</span>
            <span>-{discount.toFixed(2)} EGP</span>
          </div>
        )}
        <div className="flex justify-between text-xl font-bold border-t pt-2">
          <span>Total:</span>
          <span>{finalTotal.toFixed(2)} EGP</span>
        </div>
      </div>

      {/* Payment Button */}
      <button
        className={`w-full py-3 rounded text-white font-bold text-lg transition ${
          processing || orderStatus === "loading"
            ? "bg-gray-400 cursor-not-allowed"
            : "bg-green-600 hover:bg-green-700"
        }`}
        onClick={handlePayment}
        disabled={processing || orderStatus === "loading"}
      >
        {processing ? (
          <span className="flex items-center justify-center gap-2">
            <span className="inline-block w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
            Processing Payment...
          </span>
        ) : (
          `Pay ${finalTotal.toFixed(2)} EGP`
        )}
      </button>
    </div>
  );
}

export default Checkout;
