import { createContext, useContext, useState } from "react";
const produc = [
  {
    id: 1,
    name: "Samsung Galaxy S25 Ultra",
    productId: "SAM25U01",
    category: "Electronics",
    quantity: 25,
    purchasePrice: 280000,
    sellingPrice: 310000,
    image: "📱",
  },
  {
    id: 2,
    name: "Wireless Bluetooth Earbuds",
    productId: "EARBUD02",
    category: "Electronics",
    quantity: 150,
    purchasePrice: 2500,
    sellingPrice: 4000,
    image: "🎧",
  },
  {
    id: 3,
    name: "Dell Laptop",
    productId: "DELL003",
    category: "Electronics",
    quantity: 12,
    purchasePrice: 150000,
    sellingPrice: 175000,
    image: "💻",
  },
  {
    id: 4,
    name: "Mechanical Keyboard",
    productId: "KEY004",
    category: "Accessories",
    quantity: 45,
    purchasePrice: 5000,
    sellingPrice: 7500,
    image: "⌨️",
  },
  {
    id: 5,
    name: "Wireless Mouse",
    productId: "MOUSE05",
    category: "Accessories",
    quantity: 80,
    purchasePrice: 1200,
    sellingPrice: 2000,
    image: "🖱️",
  },
  {
    id: 6,
    name: "Coca Cola 1.5L",
    productId: "COLA006",
    category: "Drinks",
    quantity: 200,
    purchasePrice: 150,
    sellingPrice: 180,
    image: "🥤",
  },
  {
    id: 7,
    name: "Orange Juice",
    productId: "JUICE07",
    category: "Drinks",
    quantity: 75,
    purchasePrice: 180,
    sellingPrice: 250,
    image: "🧃",
  },
  {
    id: 8,
    name: "Chocolate Cake",
    productId: "CAKE008",
    category: "Food",
    quantity: 30,
    purchasePrice: 800,
    sellingPrice: 1200,
    image: "🍰",
  },
  {
    id: 9,
    name: "Cooking Oil 1L",
    productId: "OIL0009",
    category: "Food",
    quantity: 0,
    purchasePrice: 450,
    sellingPrice: 550,
    image: "🫒",
  },
  {
    id: 10,
    name: "Nike Sports Shoes",
    productId: "NIKE010",
    category: "Fashion",
    quantity: 35,
    purchasePrice: 8000,
    sellingPrice: 11000,
    image: "👟",
  },
  {
    id: 11,
    name: "Leather Jacket",
    productId: "JACK011",
    category: "Fashion",
    quantity: 18,
    purchasePrice: 12000,
    sellingPrice: 16000,
    image: "🧥",
  },
  {
    id: 12,
    name: "Sunglasses",
    productId: "GLASS12",
    category: "Accessories",
    quantity: 60,
    purchasePrice: 1500,
    sellingPrice: 2500,
    image: "🕶️",
  },
  {
    id: 13,
    name: "Smart Watch",
    productId: "WATCH13",
    category: "Electronics",
    quantity: 40,
    purchasePrice: 7000,
    sellingPrice: 9500,
    image: "⌚",
  },
  {
    id: 14,
    name: "Football",
    productId: "BALL014",
    category: "Sports",
    quantity: 22,
    purchasePrice: 1800,
    sellingPrice: 2500,
    image: "⚽",
  },
  {
    id: 15,
    name: "Backpack",
    productId: "BAG0015",
    category: "Accessories",
    quantity: 55,
    purchasePrice: 2500,
    sellingPrice: 3500,
    image: "🎒",
  },
];
{
  /* Product Cpntext */
}
const ProductContext = createContext();

export const ProductProvider = ({ children }) => {
  const [products, setProducts] = useState(produc);
  

  const addNewProduct = (product) => setProducts((prev) => [...prev, product]);

  const deleteProduct = (id) =>
    setProducts((prev) => prev.filter((p) => p.id !== id));

  const updateProduct = (id, updatedProduct) =>
    setProducts((prev) => prev.map((p) => (p.id === id ? updatedProduct : p)));

  return (
    <ProductContext.Provider
      value={{ products, addNewProduct, deleteProduct, updateProduct }}
    >
      {children}
    </ProductContext.Provider>
  );
};

{
  /* Invoice Context*/
}
export const useProducts = () => useContext(ProductContext);

const InvoiceContext = createContext();
export const InvoiceProvider = ({ children }) => {
  const [invoices, setInvoices] = useState([]);

  const addInvoice = (invoice) => setInvoices((prev) => [...prev, invoice]);
const updateInvoice =(id,updateInvoice)=>setInvoices((prev)=>prev.map((p)=>(p.id=== id? updateInvoice:p)))
  const deleteInvoice = (id) =>
    setInvoices((prev) => prev.filter((invoice) => invoice.id !== id));
  return (
    <InvoiceContext.Provider value={{ invoices, addInvoice, deleteInvoice }}>
      {children}
    </InvoiceContext.Provider>
  );
};

export const useInvoices = () => useContext(InvoiceContext);
const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);

  const addCart = (item) => {
    setCart((prev) => {
      const exist = prev.find((old) => old.id === item.id);

      if (exist) {
        // stock se zyada nahi
        if (exist.qty >= item.quantity) return prev;
        return prev.map((old) =>
          old.id === item.id ? { ...old, qty: old.qty + 1 } : old
        );
      }
      return [...prev, { ...item, qty: 1 }];
    });
  };

  const increaseQty = (id) => {
    setCart((prev) =>
      prev.map((old) =>
        old.id === id && old.qty < old.quantity
          ? { ...old, qty: old.qty + 1 }
          : old
      )
    );
  };

  const decreaseQty = (id) => {
    setCart((prev) =>
      prev
        .map((old) => (old.id === id ? { ...old, qty: old.qty - 1 } : old))
        .filter((old) => old.qty > 0)
    );
  };

  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((old) => old.id !== id));
  };

  const clearCart = () => setCart([]);

  return (
    <CartContext.Provider
      value={{ cart, addCart, increaseQty, decreaseQty, removeFromCart, clearCart }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used inside CartProvider");
  return context;
};
