import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";

const Checkout = ({ cartItems, clearCart }) => {
  const navigate = useNavigate();

  // Form ke liye states
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    address: "",
  });

  // Total bill calculate karna
  const subtotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );
  const deliveryFee = subtotal > 0 ? 40 : 0;
  const grandTotal = subtotal + deliveryFee;

  // Jab user form mein kuch type kare
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // ==========================================
  // ASLI ORDER PLACEMENT LOGIC (Axios)
  // ==========================================
  const handlePlaceOrder = async (e) => {
    e.preventDefault();

    // Validation
    if (!formData.name || !formData.phone || !formData.address) {
      alert("Please fill all the details!");
      return;
    }

    // Backend ko bhejne ke liye data object
    const orderData = {
      name: formData.name,
      phone: formData.phone,
      address: formData.address,
      total_price: grandTotal,
      cart_items: cartItems, // Laravel ise JSON array bana dega
    };

    try {
      // 🚀 Laravel API ko POST request bhejna
      const response = await axios.post(
        "http://127.0.0.1:8000/api/orders",
        orderData,
      );

      if (response.status === 201) {
        alert(
          `🎉 Congratulations ${formData.name}! Your order has been placed successfully in the database.`,
        );

        // Order success hone ke baad cart khali kar do aur home par bhej do
        clearCart();
        navigate("/");
      }
    } catch (error) {
      console.error("Order save karne mein error:", error);
      alert(
        "Dhat tere ki! Order save nahi ho paya. Make sure Laravel server is running.",
      );
    }
  };

  // Agar cart khali hai aur koi direct is page par aa jaye
  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-6">
        <h2 className="text-2xl font-bold text-slate-800 mb-4">
          Your cart is empty!
        </h2>
        <Link
          to="/"
          className="bg-blue-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-blue-700"
        >
          Go back to Menu
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-stone-50 py-12 px-6 font-sans">
      <div className="max-w-4xl mx-auto flex flex-col md:flex-row gap-8">
        {/* --- LEFT SIDE: Delivery Details Form --- */}
        <div className="md:w-2/3 bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
          <h2 className="text-2xl font-bold text-slate-800 mb-6 border-b border-slate-100 pb-4">
            Delivery Details 📍
          </h2>

          <form onSubmit={handlePlaceOrder} className="flex flex-col gap-5">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Full Name
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="e.g. Aman Kahar"
                className="w-full p-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-400 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Phone Number
              </label>
              <input
                type="number"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="10-digit mobile number"
                className="w-full p-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-400 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Complete Address
              </label>
              <textarea
                name="address"
                value={formData.address}
                onChange={handleChange}
                placeholder="House No, Building, Street, Area"
                rows="3"
                className="w-full p-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-400 focus:outline-none"
              ></textarea>
            </div>

            <button
              type="submit"
              className="mt-4 w-full bg-slate-900 hover:bg-green-600 text-white font-bold py-4 rounded-xl transition-colors duration-300 shadow-md text-lg cursor-pointer active:scale-95"
            >
              Confirm & Place Order
            </button>
          </form>
        </div>

        {/* --- RIGHT SIDE: Final Order Summary --- */}
        <div className="md:w-1/3">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 sticky top-24">
            <h3 className="text-xl font-bold text-slate-800 mb-4 border-b border-slate-100 pb-2">
              Order Summary
            </h3>

            <div className="max-h-60 overflow-y-auto mb-4 pr-2">
              {cartItems.map((item) => (
                <div
                  key={item.id}
                  className="flex justify-between items-center mb-3 text-sm"
                >
                  <div className="flex gap-2">
                    <span className="font-bold text-slate-700">
                      {item.quantity}x
                    </span>
                    <span className="text-slate-600 truncate max-w-[120px]">
                      {item.name}
                    </span>
                  </div>
                  <span className="font-semibold text-slate-800">
                    ₹{item.price * item.quantity}
                  </span>
                </div>
              ))}
            </div>

            <div className="border-t border-slate-100 pt-4 flex justify-between items-center text-lg">
              <span className="font-bold text-slate-700">Total to Pay</span>
              <span className="font-extrabold text-green-600 text-xl">
                ₹{grandTotal}
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-2 text-center font-medium">
              Includes ₹40 delivery fee
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
