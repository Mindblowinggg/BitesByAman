import { Link } from "react-router-dom";

// Ye component props ke zariye data lega (jo hum App.jsx se bhejenge)
const Cart = ({ cartItems = [], updateQuantity, removeFromCart }) => {
  // Total bill calculate karne ka logic (Item Price x Quantity)
  const subtotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );

  // Agar cart mein kuch hai tabhi 40 Rs delivery charge lagega
  const deliveryFee = subtotal > 0 ? 40 : 0;
  const grandTotal = subtotal + deliveryFee;

  return (
    <div className="min-h-screen bg-stone-50 py-12 px-6 font-sans">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-3xl md:text-4xl font-extrabold text-slate-800 mb-8 tracking-tight">
          Your Cart 🛒
        </h1>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* --- LEFT SIDE: Cart Items List --- */}
          <div className="lg:w-2/3">
            {cartItems.length === 0 ? (
              <div className="bg-white p-10 rounded-2xl shadow-sm border border-slate-100 text-center">
                <p className="text-xl text-slate-500 mb-6 font-medium">
                  Your cart is empty. Your stomach is sad. 🥺
                </p>
                {/* Wapas Home page jane ka link */}
                <Link
                  to="/"
                  className="inline-block bg-slate-900 hover:bg-blue-600 text-white font-semibold py-3 px-8 rounded-full transition-colors duration-300 shadow-md"
                >
                  Explore Menu
                </Link>
              </div>
            ) : (
              <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-2 sm:p-6 flex flex-col gap-4">
                {cartItems.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between p-4 bg-slate-50 rounded-xl border border-slate-100 hover:shadow-md transition-shadow"
                  >
                    {/* Item Image & Name */}
                    <div className="flex items-center gap-4">
                      {item.image ? (
                        <img
                          src={`http://127.0.0.1:8000/storage/${item.image}`}
                          alt={item.name}
                          className="w-20 h-20 object-cover rounded-lg shadow-sm"
                        />
                      ) : (
                        <div className="w-20 h-20 bg-slate-200 rounded-lg flex items-center justify-center text-[10px] text-slate-500">
                          No Image
                        </div>
                      )}
                      <div>
                        <h3 className="text-lg font-bold text-slate-800">
                          {item.name}
                        </h3>
                        <p className="text-blue-600 font-bold">₹{item.price}</p>
                      </div>
                    </div>

                    {/* Quantity Controls & Remove */}
                    <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6">
                      {/* Plus/Minus Buttons */}
                      <div className="flex items-center bg-white border border-slate-200 rounded-lg shadow-sm">
                        <button
                          onClick={() =>
                            updateQuantity(item.id, item.quantity - 1)
                          }
                          className="px-3 py-1 text-slate-600 hover:text-red-500 hover:bg-slate-50 font-bold text-lg rounded-l-lg transition-colors"
                        >
                          -
                        </button>
                        <span className="px-4 py-1 border-x border-slate-200 font-semibold text-slate-800">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() =>
                            updateQuantity(item.id, item.quantity + 1)
                          }
                          className="px-3 py-1 text-slate-600 hover:text-green-500 hover:bg-slate-50 font-bold text-lg rounded-r-lg transition-colors"
                        >
                          +
                        </button>
                      </div>

                      {/* Remove Button (Bin Icon) */}
                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="text-slate-400 hover:text-red-500 transition-colors p-2"
                        title="Remove Item"
                      >
                        <svg
                          className="w-6 h-6"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                          />
                        </svg>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* --- RIGHT SIDE: Order Summary (Bill) --- */}
          <div className="lg:w-1/3">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 sticky top-6">
              <h2 className="text-xl font-bold text-slate-800 mb-6 border-b border-slate-100 pb-4">
                Order Summary
              </h2>

              <div className="flex justify-between mb-4 text-slate-600 font-medium">
                <span>Subtotal</span>
                <span>₹{subtotal}</span>
              </div>

              <div className="flex justify-between mb-6 text-slate-600 font-medium">
                <span>Delivery Fee</span>
                <span>₹{deliveryFee}</span>
              </div>

              <div className="flex justify-between items-center mb-8 border-t border-slate-100 pt-4">
                <span className="text-lg font-bold text-slate-800">Total</span>
                <span className="text-2xl font-extrabold text-slate-900">
                  ₹{grandTotal}
                </span>
              </div>

              {/* 👇 NAYA LOGIC: Checkout par jane ke liye Link */}
              {cartItems.length === 0 ? (
                <button
                  disabled
                  className="w-full py-4 rounded-xl font-bold text-lg bg-slate-300 text-slate-500 cursor-not-allowed shadow-md"
                >
                  Proceed to Checkout 🚀
                </button>
              ) : (
                <Link
                  to="/checkout"
                  className="block text-center w-full py-4 rounded-xl font-bold text-lg bg-green-500 hover:bg-green-600 text-white hover:shadow-lg transform hover:-translate-y-0.5 transition-all shadow-md"
                >
                  Proceed to Checkout 🚀
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
