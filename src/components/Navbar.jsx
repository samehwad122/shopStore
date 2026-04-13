import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import logo from "../assets/images/Removal-178.png";
import { BsCart4, BsTrash, BsX } from "react-icons/bs";
import {
  increaseQty,
  decreaseQty,
  removeItem,
  selectCartTotal,
} from "../store/slices/cartSlice";
import { logoutUser } from "../store/slices/authSlice";
import Login from "./Login";
import Register from "./Register";

function Navbar() {
  const [cartOpen, setCartOpen] = useState(false);
  const [authModal, setAuthModal] = useState("none");
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const cartItems = useSelector((state) => state.cart.items);
  const total = useSelector(selectCartTotal);
  const user = useSelector((state) => state.auth.user);

  const handleCheckout = () => {
    setCartOpen(false);
    navigate("/checkout");
  };

  return (
    <div>
      {/* Navbar */}
      <nav className="relative flex items-center bg-blue-600 px-3 h-[70px]">
        <div className="flex items-center w-full">
          <img
            src={logo}
            alt="logo"
            className="absolute left-[30px] w-[71px]"
          />

          <div className="flex gap-3 absolute right-5">
            {!user ? (
              <button
                className="bg-white text-gray-800 px-4 py-2 rounded hover:bg-gray-100 transition font-medium"
                onClick={() => setAuthModal("login")}
              >
                Login
              </button>
            ) : (
              <>
                <button
                  className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 transition font-medium"
                  onClick={() => dispatch(logoutUser())}
                >
                  Logout
                </button>
                <button
                  className="bg-yellow-500 text-gray-800 px-4 py-2 rounded hover:bg-yellow-600 transition relative font-medium"
                  onClick={() => setCartOpen(true)}
                >
                  <BsCart4 size={20} />
                  {cartItems.length > 0 && (
                    <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                      {cartItems.length}
                    </span>
                  )}
                </button>
              </>
            )}
          </div>
        </div>
      </nav>

      {/* Auth Modal */}
      {authModal !== "none" && (
        <div
          className="fixed inset-0 bg-black/50 z-[1040] flex justify-end items-start p-10"
          onClick={() => setAuthModal("none")}
        >
          <div
            className="bg-white p-3 shadow-lg w-[350px] rounded-lg animate-slideIn max-h-[90%] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {authModal === "login" ? (
              <Login
                onClose={() => setAuthModal("none")}
                switchToRegister={() => setAuthModal("register")}
              />
            ) : (
              <Register
                onClose={() => setAuthModal("none")}
                switchToLogin={() => setAuthModal("login")}
              />
            )}
          </div>
        </div>
      )}

      {/* Cart Sidebar */}
      {cartOpen && user && (
        <div
          className="fixed inset-0 bg-black/50 z-[1040] flex justify-end items-start p-10"
          onClick={() => setCartOpen(false)}
        >
          <div
            className="bg-gray-100 p-3 shadow-lg rounded-lg animate-slideIn max-h-[90%] overflow-y-auto w-[350px]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center mb-3">
              <h5 className="text-lg font-semibold">Shopping Cart</h5>
              <button
                className="border border-gray-400 rounded px-2 py-1 hover:bg-gray-200 transition"
                onClick={() => setCartOpen(false)}
              >
                <BsX size={20} />
              </button>
            </div>

            {cartItems.length === 0 ? (
              <p className="text-gray-500">Your cart is empty</p>
            ) : (
              <>
                {cartItems.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between border-b py-2"
                  >
                    <img
                      src={item.img}
                      alt={item.name}
                      className="w-[50px] rounded"
                    />
                    <div className="flex-1 px-2">
                      <h6 className="text-sm font-semibold">{item.name}</h6>
                      <small className="text-gray-500">${item.price}</small>
                    </div>
                    <div className="flex items-center">
                      <button
                        className="border border-gray-400 rounded px-2 py-0.5 text-sm hover:bg-gray-200"
                        onClick={() => dispatch(decreaseQty(item.id))}
                      >
                        -
                      </button>
                      <span className="px-2 text-sm">{item.qty}</span>
                      <button
                        className="border border-gray-400 rounded px-2 py-0.5 text-sm hover:bg-gray-200"
                        onClick={() => dispatch(increaseQty(item.id))}
                      >
                        +
                      </button>
                    </div>
                    <button
                      className="bg-red-600 text-white rounded px-2 py-1 ml-2 hover:bg-red-700 transition"
                      onClick={() => dispatch(removeItem(item.id))}
                    >
                      <BsTrash />
                    </button>
                  </div>
                ))}
                <div className="mt-3 flex justify-between font-bold">
                  <span>Total:</span>
                  <span>${total.toFixed(2)}</span>
                </div>
                <button
                  className="w-full mt-3 bg-green-600 text-white py-2 rounded hover:bg-green-700 transition font-medium"
                  onClick={handleCheckout}
                >
                  Proceed to Checkout
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default Navbar;
