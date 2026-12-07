import { useState } from "react";
import { Search, ChevronDown, Pencil, Clock, ArrowUpDown, Tag, HandTruck,Numbers, CircleDollarSign, PackageCheck, ArrowRightLeft } from "lucide-react";
import { Plus, Trash2 } from "lucide-react";
import AddProduct from "../component/Addproduct";
const products = [
  {
    id: 1,
    name: "Basmati Rice",
    productId: "03J3XQAL",
    category: "Food",
    quantity: 0,
    purchasePrice: 10,
    sellingPrice: 20,
    image: "🍚",
  },
  {
    id: 2,
    name: "Strawberry Milk",
    productId: "Q03B0B89",
    category: "Drinks",
    quantity: 701,
    purchasePrice: 15,
    sellingPrice: 25,
    image: "🥛",
  },
  {
    id: 3,
    name: "PawaFlex PowerBank",
    productId: "45V7BEA",
    category: "Electronics",
    quantity: 9,
    purchasePrice: 1500,
    sellingPrice: 2000,
    image: "🔋",
  },
  {
    id: 4,
    name: "IPHONE 17 PRO MAX 512GB RED",
    productId: "SSZAEO84",
    category: "Electronics",
    quantity: 98,
    purchasePrice: 350000,
    sellingPrice: 380000,
    image: "📱",
  },
  {
    id: 5,
    name: "IPHONE 17 PRO 256GB GREEN",
    productId: "65ELBE91",
    category: "Electronics",
    quantity: 99,
    purchasePrice: 300000,
    sellingPrice: 330000,
    image: "📱",
  },
  {
    id: 6,
    name: "Watch",
    productId: "KKTZEP9",
    category: "Accessories",
    quantity: 99,
    purchasePrice: 1000,
    sellingPrice: 1500,
    image: "⌚",
  },
  {
    id: 7,
    name: "Roja Perfume",
    productId: "0BDA4NV",
    category: "Accessories",
    quantity: 100,
    purchasePrice: 5000,
    sellingPrice: 6500,
    image: "🧴",
  },
];

function Products() {
  const [productList, setProductList] = useState(products);

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All Categories");
  const [showCount, setShowCount] = useState(50);

  // Modal states
  const [showModal, setShowModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);

  // Get unique categories
  const categories = [
    "All Categories",
    ...new Set(productList.map((p) => p.category)),
  ];

  // Search and category filtering
  const filteredProducts = productList.filter((product) => {
    const matchesSearch =
      product.name.toLowerCase().includes(search.toLowerCase()) ||
      product.category.toLowerCase().includes(search.toLowerCase()) ||
      product.productId.toLowerCase().includes(search.toLowerCase());

    const matchesCategory =
      category === "All Categories" || product.category === category;

    return matchesSearch && matchesCategory;
  });

  // Apply show entries limit
  const visibleProducts = filteredProducts.slice(0, showCount);

  // Get stock status
  const getStatus = (quantity) => {
    if (quantity === 0) return "Out of Stock";
    if (quantity <= 50) return "Low Stock";
    return "In Stock";
  };

  const statusStyles = {
    "In Stock": "bg-emerald-500/15 text-emerald-400",
    "Low Stock": "bg-amber-500/15 text-amber-400",
    "Out of Stock": "bg-rose-500/15 text-rose-400",
  };

  const quantityStyles = (quantity) => {
    if (quantity === 0) return "text-rose-400";
    if (quantity <= 50) return "text-amber-400";
    return "text-emerald-400";
  };

  // Open modal for adding
  const handleAdd = () => {
    setEditingProduct(null);
    setShowModal(true);
  };

  // Open modal for updating
  const handleEdit = (product) => {
    setEditingProduct(product);
    setShowModal(true);
  };

  // Add or update product
  const handleSave = (formData) => {
    if (editingProduct) {
      // Update existing product
      setProductList((prev) =>
        prev.map((item) =>
          item.id === editingProduct.id ? { ...item, ...formData } : item,
        ),
      );
    } else {
      // Add new product
      const newProduct = {
        id: Date.now(), 
        ...formData,
      };

      setProductList((prev) => [...prev, newProduct]);
    }

    setShowModal(false);
    setEditingProduct(null);
  };

  // Delete product
  const handleDelete = (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this product?",
    );

    if (!confirmDelete) return;

    setProductList((prev) => prev.filter((product) => product.id !== id));
  };

  // Product history
  const handleHistory = (product) => {
    alert(`View history: ${product.name}`);
  };

  return (
    <div className="min-h-screen bg-[#191d29] p-4 text-white sm:p-6">
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#252e40] text-blue-400">
            <span className="text-xl">📦</span>
          </div>

          <div>
            <p className="text-[10px] uppercase tracking-widest text-gray-500">
              Home / Inventory
            </p>
            <h1 className="text-xl font-bold">Product Listing</h1>
          </div>
        </div>
      </div>

      
{/* Inventory Summary Cards */}
<div className="mb-2 grid grid-cols-3 gap-4 sm:grid-cols-4 lg:grid-cols-5">

  {/* Total Products */}
  <div className="rounded-2xl border border-[#343b4c] bg-[#222938] p-5 shadow-xl ">
    <div className="flex items-center justify-between ">
      <div>
        <p className="text-xs text-gray-400">Total Products</p>
        <h2 className=" text-2xl font-bold text-white">
          {productList.length}
        </h2>
      </div>

      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-500/15 text-2xl">
        📦
      </div>
    </div>
  </div>

  {/* In Stock Products */}
  <div className="rounded-2xl border border-[#343b4c] bg-[#222938] p-5 shadow-xl">
    <div className="flex items-center justify-between">
      <div>
        <p className="text-xs text-gray-400">In Stock Products</p>
        <h2 className="mt-2 text-2xl font-bold text-emerald-400">
          {productList.filter((p) => p.quantity > 50).length}
        </h2>
      </div>

      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-500/15 text-2xl">
        ✅
      </div>
    </div>
  </div>

  <div className="rounded-2xl border border-[#343b4c] bg-[#222938] p-5 shadow-xl">
    <div className="flex items-center justify-between">
      <div>
        <p className="text-xs text-gray-400">Low Stock Products</p>
        <h2 className="mt-2 text-2xl font-bold text-emerald-400">
          {productList.filter((p) => p.quantity <= 50 && p.quantity > 0).length}
        </h2>
      </div>

      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-500/15 text-2xl">
        ⚠️
      </div>
    </div>
  </div>

  {/* Out of Stock Products */}
  <div className="rounded-2xl border border-[#343b4c] bg-[#222938] p-5 shadow-xl">
    <div className="flex items-center justify-between">
      <div>
        <p className="text-xs text-gray-400">Out of Stock Products</p>
        <h2 className="mt-2 text-2xl font-bold text-rose-400">
          {productList.filter((p) => p.quantity === 0).length}
        </h2>
      </div>

      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-rose-500/15 text-2xl">
        🚫
      </div>
    </div>
  </div>

    <div className="rounded-2xl border border-[#343b4c] bg-[#222938] p-5 shadow-xl">
    <div className="flex items-center justify-between">
      <div>
        <p className="text-xs text-gray-400">New Products Coming Soon</p>
        <h2 className="mt-2 text-2xl font-bold text-rose-400">
          {productList.filter((p) => p.quantity === 0).length}
        </h2>
      </div>

      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-rose-500/15 text-2xl">
        🚫
      </div>
    </div>
  </div>

</div>


      {/* Table Container */}
      <div className="overflow-hidden rounded-2xl border border-[#343b4c] bg-[#222938] shadow-xl">
        {/* Search and Filters */}
        <div className="flex flex-col gap-3 border-b border-[#343b4c] p-4 sm:flex-row sm:items-center">
          {/* Search */}
          <div className="relative flex-1">
            <Search
              size={16}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"
            />

            <input
              type="text"
              placeholder="Search product, SKU, barcode..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-lg border border-[#353d4e] bg-[#191e2b] py-2.5 pl-10 pr-4 text-sm text-white outline-none placeholder:text-gray-500 focus:border-blue-500"
            />
          </div>

          {/* Category */}
          <div className="relative">
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full appearance-none rounded-lg border border-[#353d4e] bg-[#191e2b] px-4 py-2.5 pr-9 text-sm text-gray-300 outline-none focus:border-blue-500 sm:w-48"
            >
              {categories.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>

            <ChevronDown
              size={15}
              className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
            />
          </div>

          {/* Show Entries */}
          <div className="flex items-center gap-2 text-xs text-gray-500">
            <span>Show:</span>

            <select
              value={showCount}
              onChange={(e) => setShowCount(Number(e.target.value))}
              className="rounded-lg border border-[#353d4e] bg-[#191e2b] px-3 py-2.5 text-white outline-none"
            >
              <option value={5}>5</option>
              <option value={10}>10</option>
              <option value={25}>25</option>
              <option value={50}>50</option>
            </select>
          </div>

          {/* Add Product Button */}
          <button
            onClick={handleAdd}
            className="flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-500"
          >
            <Plus size={17} />
            Add Product
          </button>
        </div>

        {/* Product Table */}
        <div className="overflow-x-auto">
          <table className="w-full min-w-[850px] text-left">
            <thead className="bg-[#202634]">
              <tr className="border-b border-[#343b4c] text-[10px] uppercase tracking-wider text-gray-400">
                <th className="px-5 py-4">Product <Numbers /></th>
                <th className="px-5 py-4">P-ID <PackageCheck /></th>
                <th className="px-5 py-4">Qty <HandTruck /></th>
                <th className="px-5 py-4">Purchase Price <CircleDollarSign /></th>
                <th className="px-5 py-4">Selling Price <Tag /></th>
                <th className="px-5 py-4">Status<ArrowUpDown/> </th>
                <th className="px-5 py-4 text-center">Actions <ArrowRightLeft /></th>
              </tr>
            </thead>

            <tbody>
              {visibleProducts.length > 0 ? (
                visibleProducts.map((product) => {
                  const status = getStatus(product.quantity);

                  return (
                    <tr
                      key={product.id}
                      className="border-b border-[#343b4c]/70 transition hover:bg-[#2b3445]"
                    >
                      {/* Product */}
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#3a4354] bg-[#30394a] text-xl">
                            {product.image}
                          </div>

                          <span className="whitespace-nowrap text-xs font-medium text-gray-200">
                            {product.name}
                          </span>
                        </div>
                      </td>

                      {/* Product ID */}
                      <td className="px-5 py-4">
                        <span className="rounded-md bg-[#343d4f] px-2 py-1 text-[10px] text-gray-300">
                          {product.productId}
                        </span>
                      </td>

                      {/* Quantity */}
                      <td className="px-5 py-4">
                        <div className="w-20">
                          <p
                            className={`text-xs font-semibold ${quantityStyles(product.quantity)}`}
                          >
                            {product.quantity.toFixed(2)} Qty
                          </p>

                          <div className="mt-2 h-[3px] w-full overflow-hidden rounded-full bg-[#41495a]">
                            <div
                              className={`h-full rounded-full ${
                                status === "In Stock"
                                  ? "bg-emerald-400"
                                  : status === "Low Stock"
                                    ? "bg-amber-400"
                                    : "bg-rose-400"
                              }`}
                              style={{
                                width: `${Math.min(product.quantity, 100)}%`,
                              }}
                            />
                          </div>
                        </div>
                      </td>

                      {/* Purchase Price */}
                      <td className="px-5 py-4 text-xs text-blue-400">
                        {product.purchasePrice.toLocaleString()}
                      </td>

                      {/* Selling Price */}
                      <td className="px-5 py-4 text-xs text-gray-300">
                        {product.sellingPrice.toLocaleString()}
                      </td>

                      {/* Status */}
                      <td className="px-5 py-4">
                        <span
                          className={`whitespace-nowrap rounded-full px-3 py-1 text-[10px] font-semibold ${statusStyles[status]}`}
                        >
                          {status}
                        </span>
                      </td>

                      {/* Actions */}
                      <td className="px-5 py-4">
                        <div className="flex items-center justify-center gap-3">
                          {/* Update */}
                          <button
                            onClick={() => handleEdit(product)}
                            title="Update Product"
                            className=" transition hover:text-blue-500 text-blue-400 gap-1  mx-auto "
                          >
                            <Pencil size={16} /> update
                          </button>

                          {/* History */}
                          <button
                            onClick={() => handleHistory(product)}
                            title="Product History"
                            className="text-green-400 transition hover:text-amber-400"
                          >
                            <Clock size={16} />
                          </button>

                          {/* Delete */}
                          <button
                            onClick={() => handleDelete(product.id)}
                            title="Delete Product"
                            className="text-gray-400 transition hover:text-rose-500 text-red-400    mx-auto gap-1"
                          >
                            <Trash2 size={16} />
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td
                    colSpan="7"
                    className="px-5 py-12 text-center text-sm text-gray-500"
                  >
                    No products found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Footer */}
        <div className="flex flex-col justify-between gap-3 border-t border-[#343b4c] px-5 py-4 text-xs text-gray-400 sm:flex-row sm:items-center">
          <p>
            Showing {visibleProducts.length} of {filteredProducts.length}{" "}
            products
          </p>

          <p className="text-gray-500">Total products: {productList.length}</p>
        </div>
      </div>

      {/* Add / Update Modal */}
      {showModal && (
        <AddProduct
          key={editingProduct?.id ?? "new"}
          product={editingProduct}
          onSave={handleSave}
          onClose={() => {
            setShowModal(false);
            setEditingProduct(null);
          }}
        />
      )}
    </div>
  );
}

export default Products;
