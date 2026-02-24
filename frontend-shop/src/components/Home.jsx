import { useState, useEffect } from "react";
import axios from "axios";

// 👇 BADA BADLAV 1: Yahan addToCart ko as a prop receive kiya hai
const Home = ({ addToCart }) => {
  const [products, setProducts] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");

  const fetchProducts = async () => {
    try {
      const response = await axios.get("http://127.0.0.1:8000/api/products");
      setProducts(response.data);
    } catch (error) {
      console.error("Products lane mein error:", error);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const filteredProducts = products.filter((item) =>
    item.name.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  // 👇 BADA BADLAV 2: Ab alert ki jagah asli function call hoga
  const handleAddToCart = (item) => {
    addToCart(item);
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans">
      {/* --- 1. HERO SECTION (Light & Minimalist) --- */}
      <div className="bg-stone-100 py-20 px-8 text-center border-b border-slate-200">
        <h1 className="text-4xl md:text-6xl font-extrabold mb-4 text-slate-800 tracking-tight">
          BitesByAman
        </h1>
        <p className="text-lg md:text-xl font-medium text-slate-500 mb-10">
          Fresh groceries and delicious bites, delivered to you.
        </p>

        {/* --- 2. AESTHETIC SEARCH BAR --- */}
        <div className="max-w-2xl mx-auto relative group">
          <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none">
            <svg
              className="w-6 h-6 text-slate-400 group-focus-within:text-blue-500 transition-colors"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              ></path>
            </svg>
          </div>

          <input
            type="text"
            placeholder="Search for your favorite items..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full py-4 pl-14 pr-6 rounded-full bg-white text-slate-800 text-lg border border-slate-200 focus:outline-none focus:ring-4 focus:ring-blue-50 focus:border-blue-300 shadow-sm hover:shadow-md focus:shadow-lg transition-all duration-300"
          />
        </div>
      </div>

      {/* --- 3. PRODUCT GRID SECTION --- */}
      <div className="max-w-6xl mx-auto py-16 px-6">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold text-slate-800">
            {searchQuery
              ? `Search Results for "${searchQuery}"`
              : "Popular Menu"}
          </h2>
          <span className="text-sm font-medium text-slate-500 bg-slate-200 px-3 py-1 rounded-full">
            {filteredProducts.length} Items
          </span>
        </div>

        {filteredProducts.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-2xl border border-slate-100 shadow-sm">
            <p className="text-xl text-slate-500 font-medium">
              No items found matching your search. 😕
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {filteredProducts.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden border border-slate-100 flex flex-col group"
              >
                {/* Product Image */}
                <div className="h-52 w-full bg-slate-100 overflow-hidden relative">
                  {item.image ? (
                    <img
                      src={`http://127.0.0.1:8000/storage/${item.image}`}
                      alt={item.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-in-out"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-slate-400 text-sm">
                      No Image Available
                    </div>
                  )}
                </div>

                {/* Product Details */}
                <div className="p-5 flex flex-col flex-grow">
                  <h3 className="text-lg font-bold text-slate-800 mb-2 truncate">
                    {item.name}
                  </h3>
                  <p className="text-2xl font-extrabold text-slate-800 mb-6">
                    ₹{item.price}
                  </p>

                  <div className="mt-auto">
                    <button
                      onClick={() => handleAddToCart(item)}
                      className="w-full bg-slate-900 hover:bg-blue-600 text-white font-semibold py-3 rounded-xl transition-colors duration-300 cursor-pointer shadow-sm"
                    >
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Home;
