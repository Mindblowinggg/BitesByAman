import { useState } from "react";
import { Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import AddProducts from "./components/AddProducts";
import Home from "./components/Home";
import Cart from "./components/Cart";
import Checkout from "./components/Checkout"; // 👇 NAYA IMPORT

const App = () => {
  // ==========================================
  // CART STATE (The Bridge)
  // ==========================================
  const [cartItems, setCartItems] = useState([]);

  // Item add karne ka logic
  const addToCart = (product) => {
    const existingItem = cartItems.find((item) => item.id === product.id);

    if (existingItem) {
      setCartItems(
        cartItems.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        ),
      );
      alert(`🛒 ${product.name} ki quantity badha di gayi hai!`);
    } else {
      setCartItems([...cartItems, { ...product, quantity: 1 }]);
      alert(`🛒 ${product.name} cart mein add ho gaya!`);
    }
  };

  // Quantity change karne ka logic
  const updateQuantity = (id, newQuantity) => {
    if (newQuantity < 1) return;
    setCartItems(
      cartItems.map((item) =>
        item.id === id ? { ...item, quantity: newQuantity } : item,
      ),
    );
  };

  // Item hatane ka logic
  const removeFromCart = (id) => {
    setCartItems(cartItems.filter((item) => item.id !== id));
  };

  // 👇 NAYA LOGIC: Order place hone ke baad cart khali karne ke liye
  const clearCart = () => {
    setCartItems([]);
  };

  // Total items ginnane ka logic (Navbar ke badge ke liye)
  const totalCartItems = cartItems.reduce(
    (total, item) => total + item.quantity,
    0,
  );

  // ==========================================
  // UI (Navbar + Routes)
  // ==========================================
  return (
    <>
      {/* Navbar ko call kiya aur usko totalCartItems bhej diya */}
      <Navbar totalCartItems={totalCartItems} />

      {/* Pages ki Routing */}
      <Routes>
        <Route path="/" element={<Home addToCart={addToCart} />} />
        <Route path="/add" element={<AddProducts />} />
        <Route
          path="/cart"
          element={
            <Cart
              cartItems={cartItems}
              updateQuantity={updateQuantity}
              removeFromCart={removeFromCart}
            />
          }
        />
        {/* 👇 NAYA ROUTE: Checkout page ke liye */}
        <Route
          path="/checkout"
          element={<Checkout cartItems={cartItems} clearCart={clearCart} />}
        />
      </Routes>
    </>
  );
};

export default App;
