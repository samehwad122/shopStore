import { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { BsHeart, BsHeartFill } from "react-icons/bs";
import { fetchProducts } from "../store/slices/productsSlice";
import { addToCart, toggleWishlist } from "../store/slices/cartSlice";

function Body() {
  const dispatch = useDispatch();
  const { items: allProductsShop, status } = useSelector(
    (state) => state.products
  );
  const wishlist = useSelector((state) => state.cart.wishlist);
  const user = useSelector((state) => state.auth.user);

  const [searchType, setSearchType] = useState("name");
  const [searchValue, setSearchValue] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [authWarning, setAuthWarning] = useState(false);
  const productsPerPage = 8;

  useEffect(() => {
    if (status === "idle") {
      dispatch(fetchProducts());
    }
  }, [dispatch, status]);

  const handleAddToCart = (product) => {
    if (!user) {
      setAuthWarning(true);
      setTimeout(() => setAuthWarning(false), 3000);
      return;
    }
    dispatch(addToCart(product));
  };

  const filteredProducts = allProductsShop.filter((p) => {
    if (!p) return false;
    if (searchType === "name") {
      return p.name?.toLowerCase().includes(searchValue.toLowerCase());
    } else if (searchType === "cat") {
      return p.cat?.toLowerCase().includes(searchValue.toLowerCase());
    }
    return true;
  });

  const indexOfLast = currentPage * productsPerPage;
  const indexOfFirst = indexOfLast - productsPerPage;
  const currentProducts = filteredProducts.slice(indexOfFirst, indexOfLast);
  const totalPages = Math.ceil(filteredProducts.length / productsPerPage);

  const goToPage = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 my-4">
      {/* Auth Warning */}
      {authWarning && (
        <div className="bg-yellow-100 border border-yellow-400 text-yellow-800 px-4 py-3 rounded mb-4 text-center">
          Please login or register first to add items to cart
        </div>
      )}

      {/* Search */}
      <div className="flex flex-wrap gap-4 mb-4">
        <div className="w-full md:w-1/4">
          <select
            className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={searchType}
            onChange={(e) => setSearchType(e.target.value)}
          >
            <option value="name">Search by Name</option>
            <option value="cat">Search by Category</option>
          </select>
        </div>
        <div className="w-full md:w-1/2">
          <input
            type="text"
            className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder={`Enter product ${searchType}`}
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
          />
        </div>
      </div>

      {/* Loading */}
      {status === "loading" && (
        <div className="text-center py-8">
          <div className="inline-block w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
          <p className="mt-2 text-gray-500">Loading products...</p>
        </div>
      )}

      {/* Products Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {currentProducts.length === 0 && status !== "loading" ? (
          <p className="text-gray-500 col-span-full">No products found.</p>
        ) : (
          currentProducts.map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-lg shadow-md overflow-hidden flex flex-col h-full"
            >
              <img
                src={product.img}
                className="w-full h-48 object-cover"
                alt={product.name}
              />
              <div className="p-4 flex flex-col flex-1">
                <h5 className="text-lg font-semibold">{product.name}</h5>
                <p className="text-gray-600 text-sm mb-1">
                  <strong>Category:</strong> {product.cat}
                </p>
                <p className="text-gray-600 text-sm mb-1">
                  <strong>Color:</strong> {product.color}
                </p>
                <p className="font-bold text-lg">
                  {Number(product.price) || 0}EGP
                </p>

                <div className="flex justify-between items-center mt-auto pt-3">
                  <button
                    className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition font-medium"
                    onClick={() => handleAddToCart(product)}
                  >
                    Add to Cart
                  </button>
                  <button
                    className="bg-gray-100 p-2 rounded hover:bg-gray-200 transition"
                    onClick={() => dispatch(toggleWishlist(product.id))}
                  >
                    {wishlist.includes(product.id) ? (
                      <BsHeartFill color="red" size={20} />
                    ) : (
                      <BsHeart size={20} />
                    )}
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex justify-center mt-6">
          <nav className="flex gap-1">
            <button
              className={`px-3 py-1 rounded border ${
                currentPage === 1
                  ? "text-gray-400 border-gray-200 cursor-not-allowed"
                  : "text-blue-600 border-gray-300 hover:bg-blue-50"
              }`}
              onClick={() => goToPage(currentPage - 1)}
              disabled={currentPage === 1}
            >
              Prev
            </button>

            {Array.from({ length: totalPages }, (_, i) => (
              <button
                key={i + 1}
                className={`px-3 py-1 rounded border ${
                  currentPage === i + 1
                    ? "bg-blue-600 text-white border-blue-600"
                    : "text-blue-600 border-gray-300 hover:bg-blue-50"
                }`}
                onClick={() => goToPage(i + 1)}
              >
                {i + 1}
              </button>
            ))}

            <button
              className={`px-3 py-1 rounded border ${
                currentPage === totalPages
                  ? "text-gray-400 border-gray-200 cursor-not-allowed"
                  : "text-blue-600 border-gray-300 hover:bg-blue-50"
              }`}
              onClick={() => goToPage(currentPage + 1)}
              disabled={currentPage === totalPages}
            >
              Next
            </button>
          </nav>
        </div>
      )}
    </div>
  );
}

export default Body;
