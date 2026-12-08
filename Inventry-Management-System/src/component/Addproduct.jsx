
import { useState } from "react";
import { X } from "lucide-react";

function Addproduct({ product, onSave, onClose }) {
  const [formData, setFormData] = useState({
    name: product?.name || "",
    productId: product?.productId || "",
    category: product?.category || "",
    quantity: product?.quantity ?? "",
    purchasePrice: product?.purchasePrice ?? "",
    sellingPrice: product?.sellingPrice ?? "",
    image: product?.image || "📦",
  });

  // Jab bhi koi input badle, formData mein sirf wahi field update karo
  const handleChange = (e) => {
    const fieldName = e.target.name;
    const newValue = e.target.value;

    setFormData({ ...formData, [fieldName]: newValue });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !formData.name.trim() ||
      !formData.productId.trim() ||
      formData.quantity === "" ||
      formData.purchasePrice === "" ||
      formData.sellingPrice === ""
    ) {
      alert("Please fill all required fields");
      return;
    }

    onSave({
      ...formData,
      quantity: Number(formData.quantity),
      purchasePrice: Number(formData.purchasePrice),
      sellingPrice: Number(formData.sellingPrice),
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
      <div className="w-full max-w-lg rounded-2xl border border-[#343b4c] bg-[#222938] shadow-2xl">

        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#343b4c] p-5">
          <div>
            <h2 className="text-lg font-bold text-white">
              {product ? "Update Product" : "Add New Product"}
            </h2>

            <p className="mt-1 text-xs text-gray-400">
              {product
                ? "Update your product information"
                : "Enter details to add a new product"}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 text-gray-400 hover:bg-[#343d4f] hover:text-white"
          >
            <X size={20} />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4 p-5">

          <div>
            <label className="mb-2 block text-xs text-gray-400">
              Product Name
            </label>

            <input
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter product name"
              className="w-full rounded-lg border border-[#353d4e] bg-[#191e2b] px-4 py-3 text-sm text-white outline-none focus:border-blue-500"
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="mb-2 block text-xs text-gray-400">
                Product ID / SKU
              </label>

              <input
                name="productId"
                value={formData.productId}
                onChange={handleChange}
                placeholder="Product ID"
                className="w-full rounded-lg border border-[#353d4e] bg-[#191e2b] px-3 py-3 text-sm text-white outline-none focus:border-blue-500"
                required
              />
            </div>

            <div>
              <label className="mb-2 block text-xs text-gray-400">
                Category
              </label>

              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                className="w-full rounded-lg border border-[#353d4e] bg-[#191e2b] px-3 py-3 text-sm text-white outline-none focus:border-blue-500"
              >
                <option>Food</option>
                <option>Drinks</option>
                <option>Electronics</option>
                <option>Accessories</option>
                <option>Clothing</option>
                <option>Other</option>
              </select>
            </div>
          </div>

          <div>
            <label className="mb-2 block text-xs text-gray-400">
              Product Icon (Emoji)
            </label>

            <input
              name="image"
              value={formData.image}
              onChange={handleChange}
              placeholder="📦"
              className="w-full rounded-lg border border-[#353d4e] bg-[#191e2b] px-4 py-3 text-sm text-white outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label className="mb-2 block text-xs text-gray-400">
              Quantity
            </label>

            <input
              type="number"
              min="0"
              name="quantity"
              value={formData.quantity}
              onChange={handleChange}
              placeholder="Enter quantity"
              className="w-full rounded-lg border border-[#353d4e] bg-[#191e2b] px-4 py-3 text-sm text-white outline-none focus:border-blue-500"
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="mb-2 block text-xs text-gray-400">
                Purchase Price
              </label>

              <input
                type="number"
                min="0"
                name="purchasePrice"
                value={formData.purchasePrice}
                onChange={handleChange}
                placeholder="0"
                className="w-full rounded-lg border border-[#353d4e] bg-[#191e2b] px-3 py-3 text-sm text-white outline-none focus:border-blue-500"
                required
              />
            </div>

            <div>
              <label className="mb-2 block text-xs text-gray-400">
                Selling Price
              </label>

              <input
                type="number"
                min="0"
                name="sellingPrice"
                value={formData.sellingPrice}
                onChange={handleChange}
                placeholder="0"
                className="w-full rounded-lg border border-[#353d4e] bg-[#191e2b] px-3 py-3 text-sm text-white outline-none focus:border-blue-500"
                required
              />
            </div>
          </div>

          {/* Buttons */}
          <div className="flex justify-end gap-3 border-t border-[#343b4c] pt-4">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-[#454e60] px-5 py-2.5 text-sm text-gray-300 hover:bg-[#343d4f]"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-500"
            >
              {product ? "Update Product" : "Add Product"}
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}

export default Addproduct;
