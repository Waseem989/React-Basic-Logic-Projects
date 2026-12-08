
import { useState } from "react";
import {
  Search,
  Plus,
  Minus,
  Trash2,
  Printer,
  Receipt,
  ShoppingCart,
  CheckCircle,
  AlertCircle,
} from "lucide-react";
import { useInventory } from "../context/InventoryContext";

function Invoice() {
  const { productList, completeSale } = useInventory();

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [cart, setCart] = useState([]);
  const [generatedInvoice, setGeneratedInvoice] = useState(null);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Price ko "Rs. 1,500" format mein dikhana
  const formatPrice = (price) => {
    return "Rs. " + Number(price || 0).toLocaleString("en-PK");
  };

  // Categories ki list (duplicate nahi honi chahiye)
  const categories = ["All"];
  for (let i = 0; i < productList.length; i++) {
    const cat = productList[i].category;
    if (cat && !categories.includes(cat)) {
      categories.push(cat);
    }
  }

  // Search + category ke hisaab se products filter karna
  const filteredProducts = [];
  for (let i = 0; i < productList.length; i++) {
    const product = productList[i];
    const text = search.toLowerCase();

    const nameMatch = product.name.toLowerCase().includes(text);
    const idMatch = product.productId.toLowerCase().includes(text);
    const categoryMatch = category === "All" || product.category === category;

    if ((nameMatch || idMatch) && categoryMatch) {
      filteredProducts.push(product);
    }
  }

  // Cart mein se item dhundne ka chota helper (nahi mila to null)
  const findInCart = (id) => {
    for (let i = 0; i < cart.length; i++) {
      if (cart[i].id === id) return cart[i];
    }
    return null;
  };

  // Cart ke ek item ki quantity change karna (change = +1 ya -1)
  const changeCartQuantity = (id, change) => {
    const newCart = [];
    for (let i = 0; i < cart.length; i++) {
      const item = cart[i];
      if (item.id === id) {
        const newQty = item.quantity + change;
        if (newQty > 0) {
          newCart.push({ ...item, quantity: newQty });
        } // qty 0 ho gayi to item cart mein push hi nahi karte (remove)
      } else {
        newCart.push(item);
      }
    }
    setCart(newCart);
  };

  // Product ko cart mein add karna
  const addToInvoice = (product) => {
    setError("");
    setSuccess("");

    if (product.quantity <= 0) {
      setError("This product is out of stock.");
      return;
    }

    const existingItem = findInCart(product.id);

    if (existingItem === null) {
      // Pehli baar add ho raha hai -> quantity 1
      setCart([...cart, { ...product, quantity: 1 }]);
    } else {
      // Pehle se cart mein hai -> stock se zyada nahi ja sakte
      if (existingItem.quantity >= product.quantity) {
        setError("Only " + product.quantity + " units are available.");
        return;
      }
      changeCartQuantity(product.id, 1);
    }
  };

  // + button
  const increaseQuantity = (id) => {
    setError("");
    setSuccess("");

    // Original product dhundo taake stock pata chale
    let product = null;
    for (let i = 0; i < productList.length; i++) {
      if (productList[i].id === id) product = productList[i];
    }

    const cartItem = findInCart(id);
    if (product === null || cartItem === null) return;

    if (cartItem.quantity >= product.quantity) {
      setError("Only " + product.quantity + " units are available.");
      return;
    }

    changeCartQuantity(id, 1);
  };

  // - button
  const decreaseQuantity = (id) => {
    setError("");
    setSuccess("");
    changeCartQuantity(id, -1);
  };

  // Trash button: item poora hata do
  const removeItem = (id) => {
    setError("");
    setSuccess("");

    const newCart = [];
    for (let i = 0; i < cart.length; i++) {
      if (cart[i].id !== id) newCart.push(cart[i]);
    }
    setCart(newCart);
  };

  // Cart ka total price aur total items
  let total = 0;
  let totalItems = 0;
  for (let i = 0; i < cart.length; i++) {
    total = total + Number(cart[i].sellingPrice) * cart[i].quantity;
    totalItems = totalItems + cart[i].quantity;
  }

  // Generate invoice
  const generateInvoice = () => {
    setError("");
    setSuccess("");

    if (cart.length === 0) {
      setError("Please add at least one product.");
      return;
    }

    const result = completeSale(cart);

    if (!result.success) {
      setError(result.message);
      return;
    }

    setGeneratedInvoice(result.invoice);
    setCart([]);
    setSuccess("Invoice generated successfully!");
  };

  // Print only invoice slip
  const printInvoice = () => {
    if (!generatedInvoice) return;
    window.print();
  };

  // Show generated slip when cart is empty
  const showGeneratedSlip = generatedInvoice && cart.length === 0;

  // Slip par total quantity
  let slipQuantity = 0;
  if (generatedInvoice) {
    for (let i = 0; i < generatedInvoice.items.length; i++) {
      slipQuantity = slipQuantity + generatedInvoice.items[i].quantity;
    }
  }

  return (
    <div className="min-h-screen bg-[#191e2b] p-4 text-white sm:p-6">

      {/* Print CSS */}
      <style>{`
        @media print {
          @page {
            size: auto;
            margin: 12mm;
          }

          body * {
            visibility: hidden !important;
          }

          #invoice-slip,
          #invoice-slip * {
            visibility: visible !important;
          }

          #invoice-slip {
            position: absolute !important;
            left: 0 !important;
            top: 0 !important;
            width: 100% !important;
            max-width: 100% !important;
            margin: 0 !important;
            padding: 20px !important;
            border: none !important;
            border-radius: 0 !important;
            box-shadow: none !important;
            background: white !important;
            color: black !important;
          }

          #invoice-slip * {
            color: black !important;
            border-color: #dddddd !important;
            box-shadow: none !important;
          }

          #invoice-slip .no-print {
            display: none !important;
          }

          #invoice-slip .print-table-header {
            background: #eeeeee !important;
          }

          #invoice-slip .print-muted {
            color: #555555 !important;
          }

          #invoice-slip .print-total {
            font-size: 18px !important;
            font-weight: bold !important;
          }
        }
      `}</style>

   

      {/* Statistics */}
    

      {/* Alerts */}
      {error && (
        <div className="mb-4 flex items-center gap-2 rounded-lg border border-rose-500/20 bg-rose-500/10 px-4 py-3 text-xs text-rose-400">
          <AlertCircle size={15} />
          {error}
        </div>
      )}

      {success && (
        <div className="mb-4 flex items-center gap-2 rounded-lg border border-emerald-500/20 bg-emerald-500/10 px-4 py-3 text-xs text-emerald-400">
          <CheckCircle size={15} />
          {success}
        </div>
      )}

      {/* Main Layout: Products Left, Invoice Right */}
     <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-[minmax(0,1fr)_360px]">

        {/* LEFT: Product Section */}
        <div className="min-w-0 overflow-hidden rounded-2xl border border-[#343b4c] bg-[#222938]">

          {/* Product Header */}
          <div className="border-b border-[#343b4c] p-4">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <h2 className="text-sm font-semibold text-white">
                  Select Products
                </h2>
                <p className="mt-1 text-[10px] text-gray-500">
                  Choose products to add to your invoice
                </p>
              </div>

              <span className="rounded-lg bg-blue-500/10 px-3 py-2 text-[10px] font-semibold text-blue-400">
                {filteredProducts.length} Products
              </span>
            </div>

            {/* Search and Category */}
            <div className="flex flex-col gap-3 sm:flex-row">

              <div className="relative flex-1">
                <Search
                  size={15}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"
                />

                <input
                  type="text"
                  placeholder="Search product name or ID..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="h-10 w-full rounded-lg border border-[#343b4c] bg-[#191e2b] pl-9 pr-3 text-xs text-white outline-none placeholder:text-gray-500 focus:border-blue-500"
                />
              </div>

              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="h-10 rounded-lg border border-[#343b4c] bg-[#191e2b] px-3 text-xs text-gray-300 outline-none focus:border-blue-500"
              >
                {categories.map((item) => (
                  <option key={item} value={item}>
                    {item === "All" ? "All Categories" : item}
                  </option>
                ))}
              </select>

            </div>
          </div>

          {/* Product Cards */}
          <div className="grid grid-cols-1 gap-3 p-4 sm:grid-cols-2 lg:grid-cols-2">

            {filteredProducts.length > 0 ? (
              filteredProducts.map((product) => {
                const outOfStock = product.quantity <= 0;
                const lowStock =
                  product.quantity > 0 && product.quantity <= 50;

                const cartItem = findInCart(product.id);

                return (
                  <div
                    key={product.id}
                    className="rounded-xl border border-[#343b4c] bg-[#191e2b] p-4 transition hover:border-blue-500/50 hover:bg-[#202938]"
                  >
                    {/* Card Top */}
                    <div className="mb-4 flex items-start justify-between gap-3">

                      <div className="flex min-w-0 items-center gap-3">
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#3a4354] bg-[#30394a] text-2xl">
                          {product.image || "📦"}
                        </div>

                        <div className="min-w-0">
                          <h3 className="truncate text-xs font-semibold text-gray-200">
                            {product.name}
                          </h3>
                          <p className="mt-1 text-[10px] text-gray-500">
                            {product.productId}
                          </p>
                        </div>
                      </div>

                      <span
                        className={`shrink-0 rounded-full px-2 py-1 text-[9px] font-semibold ${
                          outOfStock
                            ? "bg-rose-500/10 text-rose-400"
                            : lowStock
                              ? "bg-amber-500/10 text-amber-400"
                              : "bg-emerald-500/10 text-emerald-400"
                        }`}
                      >
                        {outOfStock
                          ? "Out of Stock"
                          : lowStock
                            ? "Low Stock"
                            : "In Stock"}
                      </span>

                    </div>

                    {/* Price and Stock */}
                    <div className="mb-4 flex items-center justify-between border-t border-[#343b4c]/70 pt-3">
                      <div>
                        <p className="text-[10px] text-gray-500">
                          Selling Price
                        </p>
                        <p className="mt-1 text-sm font-bold text-blue-400">
                          {formatPrice(product.sellingPrice)}
                        </p>
                      </div>

                      <div className="text-right">
                        <p className="text-[10px] text-gray-500">
                          Available Stock
                        </p>
                        <p className="mt-1 text-sm font-semibold text-gray-200">
                          {product.quantity}
                        </p>
                      </div>
                    </div>

                    {/* Add Button */}
                    <button
                      disabled={outOfStock}
                      onClick={() => addToInvoice(product)}
                      className={`flex w-full items-center justify-center gap-2 rounded-lg py-2.5 text-[11px] font-semibold transition ${
                        outOfStock
                          ? "cursor-not-allowed bg-gray-600/20 text-gray-500"
                          : "bg-blue-600 text-white hover:bg-blue-500"
                      }`}
                    >
                      <Plus size={14} />
                      {outOfStock
                        ? "Unavailable"
                        : cartItem
                          ? `Added (${cartItem.quantity})`
                          : "Add to Invoice"}
                    </button>

                  </div>
                );
              })
            ) : (
              <div className="col-span-full py-12 text-center text-sm text-gray-500">
                No products found.
              </div>
            )}

          </div>

          {/* Product Footer */}
          <div className="flex justify-between border-t border-[#343b4c] px-5 py-4 text-xs text-gray-400">
            <p>Showing {filteredProducts.length} products</p>
            <p className="text-gray-500">
              Total: {productList.length}
            </p>
          </div>

        </div>

        {/* RIGHT: Invoice / Generated Slip */}
        <div className="min-w-0 lg:sticky lg:top-5">

          {showGeneratedSlip ? (

            /* Generated Invoice Slip */
            <div
              id="invoice-slip"
              className="overflow-hidden rounded-2xl border border-[#343b4c] bg-[#222938] shadow-xl"
            >

              {/* Slip Header */}
              <div className="border-b border-[#343b4c] p-5 text-center">
                <div className="no-print mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-400">
                  <CheckCircle size={25} />
                </div>

                <h2 className="text-lg font-bold text-white">
                  INVOICE SLIP
                </h2>

                <p className="mt-1 text-[10px] text-gray-400">
                  Inventory POS
                </p>
              </div>

              {/* Invoice Information */}
              <div className="space-y-3 border-b border-dashed border-[#343b4c] p-5">
                <div className="flex justify-between gap-2 text-xs">
                  <span className="text-gray-400">Invoice ID</span>
                  <span className="font-semibold text-gray-200">
                    {generatedInvoice.id}
                  </span>
                </div>

                <div className="flex justify-between gap-2 text-xs">
                  <span className="text-gray-400">Date</span>
                  <span className="text-right text-gray-200">
                    {new Date(generatedInvoice.date).toLocaleString()}
                  </span>
                </div>

                <div className="flex justify-between text-xs">
                  <span className="text-gray-400">Status</span>
                  <span className="font-semibold text-emerald-400">
                    Paid / Completed
                  </span>
                </div>
              </div>

              {/* Slip Items */}
              <div className="p-5">
                <h3 className="mb-4 text-xs font-bold uppercase tracking-wider text-gray-300">
                  Purchased Items
                </h3>

                <div className="space-y-3">
                  {generatedInvoice.items.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-start justify-between gap-3 border-b border-[#343b4c]/70 pb-3"
                    >
                      <div className="min-w-0">
                        <p className="text-xs font-semibold text-gray-200">
                          {item.name}
                        </p>

                        <p className="mt-1 text-[10px] text-gray-500">
                          {item.quantity} × {formatPrice(item.sellingPrice)}
                        </p>
                      </div>

                      <span className="whitespace-nowrap text-xs font-semibold text-blue-400">
                        {formatPrice(item.quantity * item.sellingPrice)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Slip Total */}
              <div className="mx-5 border-t border-dashed border-[#343b4c] py-5">
                <div className="mb-3 flex justify-between text-xs text-gray-400">
                  <span>Total Quantity</span>
                  <span>
                    {slipQuantity}
                  </span>
                </div>

                <div className="flex justify-between text-sm font-bold">
                  <span className="text-white">Grand Total</span>
                  <span className="print-total text-lg text-blue-400">
                    {formatPrice9(generatedInvoice.total)}
                  </span>
                </div>
              </div>

              {/* Print Button */}
              <div className="no-print border-t border-[#343b4c] p-4">
                <button
                  onClick={printInvoice}
                  className="flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 py-3 text-xs font-semibold text-white transition hover:bg-blue-500"
                >
                  <Printer size={16} />
                  Print Invoice Slip
                </button>

                <button
                  onClick={() => {
                    setGeneratedInvoice(null);
                    setSuccess("");
                  }}
                  className="mt-2 w-full rounded-lg border border-[#343b4c] bg-[#30394a] py-2.5 text-xs font-semibold text-gray-300 transition hover:bg-[#3a4559]"
                >
                  Create New Invoice
                </button>
              </div>

              <div className="border-t border-dashed border-[#343b4c] p-4 text-center">
                <p className="text-[10px] text-gray-500">
                  Thank you for your purchase!
                </p>
              </div>

            </div>

          ) : (

            /* Current Invoice Cart */
            <div className="overflow-hidden rounded-2xl border border-[#343b4c] bg-[#222938] shadow-xl">

              <div className="flex items-center justify-between border-b border-[#343b4c] p-4">
                <div>
                  <h2 className="text-sm font-semibold text-white">
                    Current Invoice
                  </h2>
                  <p className="mt-1 text-[10px] text-gray-500">
                    Review selected products
                  </p>
                </div>

                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-500/10 text-blue-400">
                  <Receipt size={17} />
                </div>
              </div>

              {/* Cart Items */}
              <div className="max-h-[400px] min-h-[180px] overflow-y-auto p-4">

                {cart.length > 0 ? (
                  <div className="space-y-3">
                    {cart.map((item) => (
                      <div
                        key={item.id}
                        className="rounded-xl border border-[#343b4c] bg-[#191e2b] p-3"
                      >
                        <div className="mb-3 flex items-start justify-between gap-2">

                          <div className="flex items-center gap-2">
                            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#30394a] text-lg">
                              {item.image || "📦"}
                            </div>

                            <div>
                              <p className="text-xs font-medium text-gray-200">
                                {item.name}
                              </p>
                              <p className="mt-1 text-[10px] text-gray-500">
                                {formatPrice(item.sellingPrice)} / unit
                              </p>
                            </div>
                          </div>

                          <button
                            onClick={() => removeItem(item.id)}
                            className="rounded-md p-1.5 text-gray-500 transition hover:bg-rose-500/10 hover:text-rose-400"
                            title="Remove item"
                          >
                            <Trash2 size={14} />
                          </button>

                        </div>

                        <div className="flex items-center justify-between">

                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => decreaseQuantity(item.id)}
                              className="flex h-7 w-7 items-center justify-center rounded-md border border-[#343b4c] text-gray-300 hover:bg-[#30394a]"
                            >
                              <Minus size={12} />
                            </button>

                            <span className="min-w-5 text-center text-xs font-semibold">
                              {item.quantity}
                            </span>

                            <button
                              onClick={() => increaseQuantity(item.id)}
                              className="flex h-7 w-7 items-center justify-center rounded-md border border-[#343b4c] text-gray-300 hover:bg-[#30394a]"
                            >
                              <Plus size={12} />
                            </button>
                          </div>

                          <span className="text-xs font-semibold text-blue-400">
                            {formatPrice(
                              item.sellingPrice * item.quantity
                            )}
                          </span>

                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="flex min-h-[180px] flex-col items-center justify-center text-center">
                    <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-[#30394a] text-gray-500">
                      <ShoppingCart size={23} />
                    </div>

                    <p className="text-xs font-medium text-gray-300">
                      Your invoice is empty
                    </p>

                    <p className="mt-1 text-[10px] text-gray-500">
                      Add products from the cards
                    </p>
                  </div>
                )}

              </div>

              {/* Cart Summary */}
              <div className="border-t border-[#343b4c] p-4">

                <div className="mb-3 flex justify-between text-xs text-gray-400">
                  <span>Total Items</span>
                  <span className="font-medium text-gray-200">
                    {totalItems}
                  </span>
                </div>

                <div className="mb-4 flex justify-between text-xs text-gray-400">
                  <span>Subtotal</span>
                  <span className="font-medium text-gray-200">
                    {formatPrice(total)}
                  </span>
                </div>
                <div className="mb-4 flex justify-between text-xs text-gray-400">
                  <span>Taxxxx</span>
                  <span className="font-medium text-gray-200">
                    {formatPrice(total)}
                  </span>
                </div>

                <div className="mb-4 flex items-center justify-between border-t border-dashed border-[#343b4c] pt-4">
                  <span className="text-sm font-semibold text-white">
                    Grand Total
                  </span>

                  <span className="text-lg font-bold text-blue-400">
                    {formatPrice(total)}
                  </span>
                </div>

                <button
                  onClick={generateInvoice}
                  disabled={cart.length === 0}
                  className="flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 py-3 text-xs font-semibold text-white transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:bg-gray-600/30 disabled:text-gray-500"
                >
                  <Receipt size={15} />
                  Generate Invoice
                </button>

              </div>
            </div>
          )}

        </div>

      </div>
    </div>
  );
}

export default Invoice;
