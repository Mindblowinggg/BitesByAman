import { useState, useEffect } from "react";
import axios from "axios";

const AddProducts = () => {
  // ==========================================
  // STATES
  // ==========================================
  const [products, setProducts] = useState([]);

  // Naya add karne ke liye states
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [image, setImage] = useState(null);

  // 👇 Edit karne ke liye states 👇
  const [editingId, setEditingId] = useState(null);
  const [editName, setEditName] = useState("");
  const [editPrice, setEditPrice] = useState("");
  const [editImage, setEditImage] = useState(null); // Edit wali image ki state

  // ==========================================
  // 1. GET (Read)
  // ==========================================
  const fetchProducts = async () => {
    try {
      const response = await axios.get("http://127.0.0.1:8000/api/products");
      setProducts(response.data);
    } catch (error) {
      console.error("Data lane mein error:", error);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // ==========================================
  // 2. POST (Create with Image)
  // ==========================================
  const handleSave = async (e) => {
    e.preventDefault();

    if (!name || !price) {
      alert("Please enter name and price!");
      return;
    }

    const formData = new FormData();
    formData.append("name", name);
    formData.append("price", price);

    if (image) {
      formData.append("image", image);
    }

    try {
      const response = await axios.post(
        "http://127.0.0.1:8000/api/products",
        formData,
        { headers: { "Content-Type": "multipart/form-data" } },
      );

      alert("Product Added Successfully! 🎉");

      setName("");
      setPrice("");
      setImage(null);
      document.getElementById("imageInput").value = "";

      setProducts([...products, response.data]);
    } catch (error) {
      console.error("Error saving data:", error);
    }
  };

  // ==========================================
  // 3. DELETE
  // ==========================================
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm("Are you sure you want to delete?");
    if (!confirmDelete) return;

    try {
      await axios.delete(`http://127.0.0.1:8000/api/products/${id}`);
      const updatedList = products.filter((item) => item.id !== id);
      setProducts(updatedList);
    } catch (error) {
      console.error("Delete karne mein error:", error);
    }
  };

  // ==========================================
  // 4. UPDATE (Edit with Image Logic)
  // ==========================================
  const startEditing = (item) => {
    setEditingId(item.id);
    setEditName(item.name);
    setEditPrice(item.price);
    setEditImage(null); // Purani state clear kar do
  };

  const handleUpdate = async (id) => {
    const confirmUpdate = window.confirm("Are you sure you want to update?");
    if (!confirmUpdate) return;

    // 1. FormData Banao
    const formData = new FormData();
    formData.append("name", editName);
    formData.append("price", editPrice);

    // 2. Laravel ko trick karne ke liye _method PUT bhejo
    formData.append("_method", "PUT");

    // 3. Agar nayi image select ki hai, toh wo bhi daal do
    if (editImage) {
      formData.append("image", editImage);
    }

    try {
      // 4. PUT ki jagah POST use karenge (Kyunki FormData PUT support nahi karta Laravel mein seedhe)
      const response = await axios.post(
        `http://127.0.0.1:8000/api/products/${id}`,
        formData,
        { headers: { "Content-Type": "multipart/form-data" } },
      );

      const updatedList = products.map((item) =>
        item.id === id ? response.data : item,
      );

      setProducts(updatedList);
      setEditingId(null);
      setEditImage(null);
      alert("Product Updated Successfully! ✅");
    } catch (error) {
      console.error("Update karne mein error:", error);
    }
  };

  const handleKeyDown = (e, id) => {
    if (e.key === "Enter") {
      handleUpdate(id);
    }
  };

  // ==========================================
  // USER INTERFACE (UI)
  // ==========================================
  return (
    <div className="min-h-screen bg-slate-100 p-8">
      <div className="max-w-2xl mx-auto">
        {/* --- FORM SECTION --- */}
        <div className="bg-white p-6 rounded-xl shadow-md mb-8">
          <h2 className="text-xl font-bold mb-4 text-slate-800">
            Add New Product
          </h2>
          <div className="flex flex-col gap-4">
            <div className="flex gap-4">
              <input
                type="text"
                placeholder="Product Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="border border-slate-300 p-2 rounded w-full"
              />
              <input
                type="number"
                placeholder="Price"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                className="border border-slate-300 p-2 rounded w-full"
              />
            </div>
            <div className="flex gap-4 items-center">
              <input
                id="imageInput"
                type="file"
                accept="image/*"
                onChange={(e) => setImage(e.target.files[0])}
                className="border border-slate-300 p-1.5 rounded w-full bg-slate-50 text-sm cursor-pointer"
              />
              <button
                onClick={handleSave}
                className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-2 rounded font-semibold transition-all duration-300 ease-in-out cursor-pointer hover:scale-105 active:scale-95 shadow-md hover:shadow-lg"
              >
                Add
              </button>
            </div>
          </div>
        </div>

        {/* --- LIST SECTION --- */}
        <div className="bg-white p-6 rounded-xl shadow-md">
          <h2 className="text-xl font-bold mb-4 text-slate-800">
            Product Inventory
          </h2>

          {products.length === 0 ? (
            <p className="text-slate-500 text-center py-4">
              No products found. Add some!
            </p>
          ) : (
            <div className="flex flex-col gap-3">
              {products.map((item) => (
                <div
                  key={item.id}
                  className="flex justify-between items-center bg-slate-50 border border-slate-200 p-4 rounded-lg hover:shadow-sm transition-all"
                >
                  {editingId === item.id ? (
                    // 🟢 EDIT MODE
                    <div className="flex flex-col gap-2 w-full">
                      <div className="flex gap-2 w-full">
                        <input
                          type="text"
                          value={editName}
                          onChange={(e) => setEditName(e.target.value)}
                          onKeyDown={(e) => handleKeyDown(e, item.id)}
                          className="border border-blue-400 p-1.5 rounded w-full outline-none focus:ring-2 focus:ring-blue-300"
                          autoFocus
                        />
                        <input
                          type="number"
                          value={editPrice}
                          onChange={(e) => setEditPrice(e.target.value)}
                          onKeyDown={(e) => handleKeyDown(e, item.id)}
                          className="border border-blue-400 p-1.5 rounded w-32 outline-none focus:ring-2 focus:ring-blue-300"
                        />
                      </div>
                      <div className="flex gap-2 w-full items-center">
                        {/* Edit Mode mein nayi photo daalne ka option */}
                        <input
                          type="file"
                          accept="image/*"
                          onChange={(e) => setEditImage(e.target.files[0])}
                          className="border border-blue-400 bg-white p-1 rounded w-full text-sm cursor-pointer"
                        />
                        <button
                          onClick={() => handleUpdate(item.id)}
                          className="bg-green-500 hover:bg-green-600 text-white px-4 py-1.5 rounded text-sm font-medium transition-all shadow-md"
                        >
                          Save
                        </button>
                        <button
                          onClick={() => {
                            setEditingId(null);
                            setEditImage(null); // Cancel karne par image state khali
                          }}
                          className="bg-slate-400 hover:bg-slate-500 text-white px-4 py-1.5 rounded text-sm font-medium transition-all shadow-md"
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  ) : (
                    // 🔵 NORMAL MODE
                    <>
                      <div className="flex items-center gap-4">
                        {item.image ? (
                          <img
                            src={`http://127.0.0.1:8000/storage/${item.image}`}
                            alt={item.name}
                            className="w-16 h-16 object-cover rounded-md border border-slate-200 shadow-sm"
                          />
                        ) : (
                          <div className="w-16 h-16 bg-slate-200 rounded-md flex items-center justify-center text-[10px] text-slate-500 font-medium border border-slate-300">
                            No Image
                          </div>
                        )}

                        <div>
                          <p className="font-bold text-slate-800 text-lg">
                            {item.name}
                          </p>
                          <p className="text-md text-green-600 font-bold">
                            ₹{item.price}
                          </p>
                        </div>
                      </div>

                      <div className="flex gap-2">
                        <button
                          onClick={() => startEditing(item)}
                          className="bg-amber-500 hover:bg-amber-600 text-white px-4 py-1.5 rounded text-sm font-medium transition-all duration-300 ease-in-out cursor-pointer hover:scale-105 active:scale-95 shadow-md"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleDelete(item.id)}
                          className="bg-red-500 hover:bg-red-600 text-white px-4 py-1.5 rounded text-sm font-medium transition-all duration-300 ease-in-out cursor-pointer hover:scale-105 active:scale-95 shadow-md"
                        >
                          Delete
                        </button>
                      </div>
                    </>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AddProducts;
