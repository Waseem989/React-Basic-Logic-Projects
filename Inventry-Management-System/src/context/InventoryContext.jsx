
import { createContext, useContext, useState } from "react";

const InventoryContext = createContext(null);

// Initial inventory data
const initialProducts = [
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

export function InventoryProvider({ children }) {
  const [productList, setProductList] = useState(initialProducts);
  const [sales, setSales] = useState([]);

  // Complete a sale and deduct stock
  const completeSale = (cart) => {
    // First validate all products
    for (const item of cart) {
      const product = productList.find((p) => p.id === item.id);

      if (!product || item.quantity > product.quantity) {
        return {
          success: false,
          message: `${item.name} has insufficient stock.`,
        };
      }
    }

    // Deduct sold quantities
    setProductList((prev) =>
      prev.map((product) => {
        const soldItem = cart.find((item) => item.id === product.id);

        if (!soldItem) return product;

        return {
          ...product,
          quantity: product.quantity - soldItem.quantity,
        };
      })
    );

    // Create invoice
    const invoice = {
      id: `INV-${Date.now()}`,
      date: new Date().toISOString(),
      items: cart,
      total: cart.reduce(
        (sum, item) => sum + item.sellingPrice * item.quantity,
        0
      ),
    };

    setSales((prev) => [...prev, invoice]);

    return {
      success: true,
      invoice,
    };
  };

  return (
    <InventoryContext.Provider
      value={{ productList, setProductList, sales, completeSale }}
    >
      {children}
    </InventoryContext.Provider>
  );
}

export function useInventory() {
  const context = useContext(InventoryContext);

  if (!context) {
    throw new Error(
      "useInventory must be used inside InventoryProvider"
    );
  }

  return context;
}
