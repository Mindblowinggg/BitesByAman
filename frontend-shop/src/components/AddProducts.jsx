import { useState, useEffect } from "react";
import axios from "axios";

const AddProducts = () => {
  const [products, setProducts] = useState([]);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [image, setImage] = useState(null);

  const [editingId, setEditingId] = useState(null);
  const [editName, setEditName] = useState("");
  const [editPrice, setEditPrice] = useState("");
  const [editImage, setEditImage] = useState(null);

  // 👇 API URL ko dynamic banaya
  const API_BASE_URL = import.meta.env.VITE_API_URL || "http://127.0.0.1:8000";

  const fetchProducts = async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/api/products`);
      setProducts(response.data);
    } catch (error) {
      console.error("Data lane mein error:", error);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleSave = async (e) => {
    e.preventDefault();
    if (!name || !price) {
      alert("Please enter name and price!");
      return;
    }

    const formData = new FormData();
    formData.append("name", name);
    formData.append("price", price);
    if (image) formData.append("image", image);

    try {
      const response = await axios.post(
        `${API_BASE_URL}/api/products`,
        formData,
        {
          headers: { "Content-Type": "multipart/form-data" },
        },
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

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure?")) return;
    try {
      await axios.delete(`${API_BASE_URL}/api/products/${id}`);
      setProducts(products.filter((item) => item.id !== id));
    } catch (error) {
      console.error("Delete karne mein error:", error);
    }
  };

  const startEditing = (item) => {
    setEditingId(item.id);
    setEditName(item.name);
    setEditPrice(item.price);
    setEditImage(null);
  };

  const handleUpdate = async (id) => {
    const formData = new FormData();
    formData.append("name", editName);
    formData.append("price", editPrice);
    formData.append("_method", "PUT"); // Laravel Trick
    if (editImage) formData.append("image", editImage);

    try {
      const response = await axios.post(
        `${API_BASE_URL}/api/products/${id}`,
        formData,
        {
          headers: { "Content-Type": "multipart/form-data" },
        },
      );
      setProducts(
        products.map((item) => (item.id === id ? response.data : item)),
      );
      setEditingId(null);
      setEditImage(null);
      alert("Product Updated Successfully! ✅");
    } catch (error) {
      console.error("Update karne mein error:", error);
    }
  };

  const handleKeyDown = (e, id) => {
    if (e.key === "Enter") handleUpdate(id);
  };

  return (
    <div className="min-h-screen bg-slate-100 p-8 font-sans">
      <div className="max-w-2xl mx-auto">
        {/* --- FORM SECTION --- */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 mb-8">
          <h2 className="text-xl font-bold mb-5 text-slate-800 flex items-center gap-2">
            <span>📦</span> Add New Product
          </h2>
          <div className="flex flex-col gap-4">
            <div className="flex gap-4">
              <input
                type="text"
                placeholder="Product Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="border border-slate-200 p-3 rounded-xl w-full focus:ring-2 focus:ring-blue-500 outline-none transition-all"
              />
              <input
                type="number"
                placeholder="Price"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                className="border border-slate-200 p-3 rounded-xl w-full focus:ring-2 focus:ring-blue-500 outline-none transition-all"
              />
            </div>
            <div className="flex gap-4 items-center">
              <input
                id="imageInput"
                type="file"
                accept="image/*"
                onChange={(e) => setImage(e.target.files[0])}
                className="border border-dashed border-slate-300 p-2 rounded-xl w-full bg-slate-50 text-sm cursor-pointer file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
              />
              <button
                onClick={handleSave}
                className="bg-slate-900 hover:bg-blue-600 text-white px-10 py-3 rounded-xl font-bold transition-all shadow-md active:scale-95"
              >
                Add
              </button>
            </div>
          </div>
        </div>

        {/* --- LIST SECTION --- */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
          <h2 className="text-xl font-bold mb-5 text-slate-800">
            Product Inventory
          </h2>
          {products.length === 0 ? (
            <p className="text-slate-400 text-center py-10">
              No products found. Start adding!
            </p>
          ) : (
            <div className="flex flex-col gap-4">
              {products.map((item) => (
                <div
                  key={item.id}
                  className="flex justify-between items-center bg-slate-50 border border-slate-100 p-4 rounded-2xl hover:bg-white hover:shadow-md transition-all group"
                >
                  {editingId === item.id ? (
                    <div className="flex flex-col gap-3 w-full">
                      <div className="flex gap-2 w-full">
                        <input
                          type="text"
                          value={editName}
                          onChange={(e) => setEditName(e.target.value)}
                          onKeyDown={(e) => handleKeyDown(e, item.id)}
                          className="border border-blue-400 p-2 rounded-xl w-full outline-none"
                          autoFocus
                        />
                        <input
                          type="number"
                          value={editPrice}
                          onChange={(e) => setEditPrice(e.target.value)}
                          onKeyDown={(e) => handleKeyDown(e, item.id)}
                          className="border border-blue-400 p-2 rounded-xl w-32 outline-none"
                        />
                      </div>
                      <div className="flex gap-2">
                        <input
                          type="file"
                          accept="image/*"
                          onChange={(e) => setEditImage(e.target.files[0])}
                          className="text-xs w-full"
                        />
                        <button
                          onClick={() => handleUpdate(item.id)}
                          className="bg-green-500 text-white px-4 py-2 rounded-lg font-bold"
                        >
                          Save
                        </button>
                        <button
                          onClick={() => setEditingId(null)}
                          className="bg-slate-300 text-slate-600 px-4 py-2 rounded-lg font-bold"
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  ) : (
                    <>
                      <div className="flex items-center gap-4">
                        <img
                          src={`${API_BASE_URL}/storage/${item.image}`}
                          alt={item.name}
                          className="w-14 h-14 object-cover rounded-xl shadow-sm group-hover:scale-105 transition-transform"
                          onError={(e) => {
                            e.target.src = "https://via.placeholder.com/150";
                          }}
                        />
                        <div>
                          <p className="font-bold text-slate-800">
                            {item.name}
                          </p>
                          <p className="text-blue-600 font-bold">
                            ₹{item.price}
                          </p>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <button
                          onClick={() => startEditing(item)}
                          className="text-amber-500 hover:bg-amber-50 p-2 rounded-lg transition-colors"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleDelete(item.id)}
                          className="text-red-500 hover:bg-red-50 p-2 rounded-lg transition-colors"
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
