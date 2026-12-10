import React from "react";
import { useState } from "react";
import { useProducts } from "../context/ProductContext";
import { useCart, useInvoices } from "../context/ProductContext";

const Invoice = () => {
  const { products } = useProducts();
  const{addInvoice}=useInvoices();

  const { cart, addCart, increaseQty, decreaseQty, removeFromCart, clearCart } =
    useCart();
  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
  const totalAmount = cart.reduce(
    (sum, item) => sum + item.qty * item.sellingPrice,
    0,
  );

  {/* inVoice Add */}
  const handleGenerateInvoice = () => {
  if (cart.length === 0) {
    alert("Please add products first!");
    return;
  }

  const newInvoice = {
    id: Date.now(),
    invoiceNumber: `INV-${Date.now()}`,
    date: new Date().toLocaleString(),

    items: cart.map((item) => ({
      id: item.id,
      name: item.name,
      productId: item.productId,
      sellingPrice: item.sellingPrice,
      qty: item.qty,
      total: item.qty * item.sellingPrice,
    })),

    totalItems,
    totalAmount,
  };

  addInvoice(newInvoice);

  clearCart();

  alert("Invoice generated successfully!");
};

  return (
    <div className="flex flex-col lg:flex-row gap-6 p-4">
      {/* Products Grid */}
      <div className="flex-1">
        <div className="grid md:grid-cols-4 gap-4 grid-cols-3">
          {products.map((product) => (
            <div
              key={product.id}
              className="group bg-white border border-gray-200 rounded-2xl
              shadow-sm hover:shadow-xl hover:-translate-y-1
              transition-all duration-300 overflow-hidden"
            >
              <div className="bg-gray-50 h-40 flex items-center justify-center relative">
                <span className="text-7xl group-hover:scale-110 transition-transform duration-300">
                  {product.image}
                </span>
                <span
                  className={`absolute top-3 right-3 text-xs font-semibold px-3 py-1 rounded-full ${
                    product.quantity > 0
                      ? "bg-green-100 text-green-700"
                      : "bg-red-100 text-red-700"
                  }`}
                >
                  {product.quantity > 0 ? "In Stock" : "Out of Stock"}
                </span>
              </div>

              <div className="p-5">
                <div className="flex justify-between items-start gap-2 mb-1">
                  <div>
                    <h2 className="text-lg font-bold text-gray-800">
                      {product.name}
                    </h2>
                    <p className="text-xs text-gray-400 mt-1">
                      ID: {product.productId}
                    </p>
                  </div>
                  <span className="bg-blue-50 text-blue-600 text-xs px-3 py-1 rounded-full">
                    {product.category}
                  </span>
                </div>

                <div className="flex justify-between items-center py-3 border-y border-gray-100">
                  <span className="text-sm text-gray-500">
                    Available Quantity
                  </span>
                  <span className="font-semibold text-gray-800">
                    {product.quantity}
                  </span>
                </div>

                <div className="flex justify-between items-center mt-4">
                  <div className="text-right">
                    <p className="text-xs text-gray-400">Selling Price</p>
                    <p className="text-xl font-bold text-blue-600">
                      ${product.sellingPrice.toLocaleString()}
                    </p>
                  </div>
                </div>

                <div className="flex gap-3 mt-5">
                  <button
                    disabled={product.quantity === 0}
                    onClick={() => addCart(product)}
                    className="flex-1 bg-blue-600 hover:bg-blue-700 text-white
                    font-medium py-2.5 rounded-lg transition active:scale-95
                    disabled:bg-gray-300 disabled:cursor-not-allowed"
                  >
                    Add To Invoice
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Cart / Invoice Panel */}
      <div>
        {/* Cart / Invoice Panel */}
        {/* Cart / Invoice Panel */}
        <div className="lg:w-96 w-full self-start lg:sticky lg:top-4">
          <div className="bg-white border border-gray-200 rounded-2xl shadow-lg overflow-hidden">
            <div className="bg-blue-600 text-white px-5 py-4 flex justify-between items-center">
              <h1 className="text-lg font-bold">🧾 Your Invoice</h1>
              <span className="bg-white/20 text-sm px-3 py-1 rounded-full">
                {totalItems} items
              </span>
            </div>

            <div className="max-h-96 overflow-y-auto divide-y divide-gray-100">
              {cart.length === 0 ? (
                <div className="py-12 text-center text-gray-400">
                  <p className="text-5xl mb-2">🛒</p>
                  <p className="text-sm">Cart khali hai</p>
                </div>
              ) : (
                cart.map((item) => (
                  <div key={item.id} className="flex items-center gap-3 p-4">
                    <div className="text-3xl bg-gray-50 w-12 h-12 rounded-lg flex items-center justify-center">
                      {item.image}
                    </div>

                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-gray-800 truncate">
                        {item.name}
                      </p>
                      <p className="text-xs text-gray-400">
                        ${item.sellingPrice.toLocaleString()} each
                      </p>

                      <div className="flex items-center gap-2 mt-2">
                        <button
                          onClick={() => decreaseQty(item.id)}
                          className="w-7 h-7 rounded-md bg-gray-100 hover:bg-gray-200 font-bold"
                        >
                          −
                        </button>
                        <span className="w-6 text-center text-sm font-semibold">
                          {item.qty}
                        </span>
                        <button
                          onClick={() => increaseQty(item.id)}
                          disabled={item.qty >= item.quantity}
                          className="w-7 h-7 rounded-md bg-gray-100 hover:bg-gray-200 font-bold disabled:opacity-40 disabled:cursor-not-allowed"
                        >
                          +
                        </button>
                      </div>
                    </div>

                    <div className="text-right">
                      <p className="font-bold text-gray-800">
                        ${(item.qty * item.sellingPrice).toLocaleString()}
                      </p>
                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="text-xs text-red-500 hover:text-red-700 mt-2"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

            {cart.length > 0 && (
              <div className="border-t border-gray-100 p-5 space-y-3 bg-gray-50">
                <div className="flex justify-between text-sm text-gray-500">
                  <span>Total Items</span>
                  <span>{totalItems}</span>
                </div>
                <div className="flex justify-between text-lg font-bold text-gray-800">
                  <span>Total</span>
                  <span className="text-blue-600">
                    ${totalAmount.toLocaleString()}
                  </span>
                </div>

                <button className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 rounded-lg transition active:scale-95"  onClick={handleGenerateInvoice}>
                  Generate Invoice
                </button>
                <button
                  onClick={clearCart}
                  className="w-full text-sm text-red-500 hover:text-red-700 py-1"
                >
                  Clear Cart
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Invoice;
