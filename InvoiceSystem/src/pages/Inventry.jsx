import React from "react";
import { useState } from "react";
import Add from "../component/Add";
import { useProducts } from "../context/ProductContext";

const Inventry = () => {
const { products, deleteProduct, updateProduct } = useProducts();
const[showModel, setShowModel] = useState(false);

  return (
    <>
    {showModel && <Add setShowModel={setShowModel} />}
      <div className="flex justify-between items-center p-3" >
        <div className="flex gap-3">
          <button className="bg-gray-200 hover:bg-gray-300 text-gray-700 py-2 px-4 rounded-full transition active:scale-95">
            All Category
          </button>
          <button className="bg-gray-200 hover:bg-gray-300 text-gray-700 py-2 px-4 rounded-full transition active:scale-95">
            All Category
          </button>
          <button className="bg-gray-200 hover:bg-gray-300 text-gray-700 py-2 px-4 rounded-full transition active:scale-95">
            All Category
          </button>
        </div>

        <button className="bg-green-500 hover:bg-green-600 text-white py-2 px-4 rounded-full transition active:scale-95" onClick={()=>setShowModel(true)} >
          + Add Product
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 ">
        {products.map((product) => ( 
          <div
            key={product.id}
            className="group bg-white border border-gray-200 rounded-2xl
      shadow-sm hover:shadow-xl hover:-translate-y-1
      transition-all duration-300 overflow-hidden"
          >
            {/* Product Image */}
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

            {/* Product Details */}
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

              {/* Quantity */}
              <div className="flex justify-between items-center py-3 border-y border-gray-100">
                <span className="text-sm text-gray-500">
                  Available Quantity
                </span>
                <span className="font-semibold text-gray-800">
                  {product.quantity}
                </span>
              </div>

              {/* Prices */}
              <div className="flex justify-between items-center mt-4">
                <div>
                  <p className="text-xs text-gray-400">Purchase Price</p>
                  <p className="text-sm font-medium text-gray-600">
                    ${product.purchasePrice.toLocaleString()}
                  </p>
                </div>

                <div className="text-right">
                  <p className="text-xs text-gray-400">Selling Price</p>
                  <p className="text-xl font-bold text-blue-600">
                    ${product.sellingPrice.toLocaleString()}
                  </p>
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-3 mt-5">
                <button
                  className="flex-1 bg-blue-600 hover:bg-blue-700
            text-white font-medium py-2.5 rounded-lg
            transition active:scale-97"
                  onClick={() => updateProduct(product.id)}
                  >
                  Edit
                </button>

                <button
                  className="flex-1 bg-red-50 hover:bg-red-100
            text-red-600 font-medium py-2.5 rounded-lg
            transition active:scale-97"
                 onClick={() => deleteProduct(product.id)} >
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
};

export default Inventry;
