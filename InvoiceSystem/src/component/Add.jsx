import { useState } from "react";
import { useProducts } from "../context/ProductContext";

const Add = ({ setShowModel }) => {
  const { addNewProduct } = useProducts();

  const [form, setForm] = useState({
    name: "",
    productId: "",
    category: "",
    image: "",
    quantity: "",
    purchasePrice: "",
    sellingPrice: "",
  });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    addNewProduct({
      ...form,
      id: Date.now(),
      quantity: Number(form.quantity),
      purchasePrice: Number(form.purchasePrice),
      sellingPrice: Number(form.sellingPrice),
    });
    setShowModel(false);
  };

  const input =
    "mt-1 w-full border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500";

  // har input ke common props
  const bind = (name) => ({
    name,
    value: form[name],
    onChange: handleChange,
    className: input,
    required: true,
  });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <form onSubmit={handleSubmit} className="w-full max-w-lg max-h-[90vh] overflow-y-auto bg-white rounded-2xl shadow-xl p-6">
        <h2 className="text-xl font-bold text-gray-800 mb-5">Add Product</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <label className="sm:col-span-2 text-sm text-gray-500">
            Product Name
            <input type="text" {...bind("name")} />
          </label>
          <label className="text-sm text-gray-500">
            Product ID
            <input type="text" {...bind("productId")} />
          </label>
          <label className="text-sm text-gray-500">
            Category
            <input type="text" {...bind("category")} />
          </label>
          <label className="text-sm text-gray-500">
            Image (emoji)
            <input type="text" {...bind("image")} />
          </label>
          <label className="text-sm text-gray-500">
            Quantity
            <input type="number" min="0" {...bind("quantity")} />
          </label>
          <label className="text-sm text-gray-500">
            Purchase Price
            <input type="number" min="0" {...bind("purchasePrice")} />
          </label>
          <label className="text-sm text-gray-500">
            Selling Price
            <input type="number" min="0" {...bind("sellingPrice")} />
          </label>
        </div>

        <div className="flex gap-3 mt-6">
          <button type="submit" className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-medium py-2.5 rounded-lg">
            Save
          </button>
          <button type="button" onClick={() => setShowModel(false)} className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium py-2.5 rounded-lg">
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default Add;