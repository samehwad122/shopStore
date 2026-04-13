import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";

function ThankYou() {
  const navigate = useNavigate();
  const currentOrder = useSelector((state) => state.orders.currentOrder);

  return (
    <div className="max-w-2xl mx-auto px-4 py-16 text-center">
      <div className="bg-white rounded-lg shadow-md p-8">
        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <svg
            className="w-8 h-8 text-green-600"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M5 13l4 4L19 7"
            />
          </svg>
        </div>

        <h1 className="text-3xl font-bold text-green-600 mb-4">
          Thank You for Your Order!
        </h1>

        <p className="text-gray-600 mb-2">
          Your payment has been successfully processed.
        </p>

        {currentOrder && (
          <div className="bg-gray-50 rounded p-4 my-4 text-left">
            <p className="text-sm text-gray-500">
              <strong>Order ID:</strong> {currentOrder.id}
            </p>
            <p className="text-sm text-gray-500">
              <strong>Status:</strong>{" "}
              <span className="text-green-600 font-medium">
                {currentOrder.status === "paid" ? "Paid" : currentOrder.status}
              </span>
            </p>
            <p className="text-sm text-gray-500">
              <strong>Total:</strong> {currentOrder.total?.toFixed(2)} EGP
            </p>
          </div>
        )}

        <p className="text-gray-500 text-sm mb-6">
          You will receive a confirmation email shortly.
        </p>

        <button
          className="bg-blue-600 text-white px-8 py-3 rounded hover:bg-blue-700 transition font-medium"
          onClick={() => navigate("/")}
        >
          Continue Shopping
        </button>
      </div>
    </div>
  );
}

export default ThankYou;
