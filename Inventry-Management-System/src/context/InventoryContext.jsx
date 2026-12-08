
import { createContext, useContext, useState } from "react";

const InventoryContext = createContext(null);

// Initial inventory data
const Products = [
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
  {
  id: 8,
  name: "Samsung Galaxy S25 Ultra",
  productId: "SAM25U01",
  category: "Electronics",
  quantity: 25,
  purchasePrice: 280000,
  sellingPrice: 310000,
  image: "📱",
},
{
  id: 9,
  name: "Wireless Bluetooth Earbuds",
  productId: "EARBUD02",
  category: "Electronics",
  quantity: 150,
  purchasePrice: 2500,
  sellingPrice: 4000,
  image: "🎧",
},
{
  id: 10,
  name: "Dell Laptop",
  productId: "DELL003",
  category: "Electronics",
  quantity: 12,
  purchasePrice: 150000,
  sellingPrice: 175000,
  image: "💻",
},
{
  id: 11,
  name: "Mechanical Keyboard",
  productId: "KEY004",
  category: "Accessories",
  quantity: 45,
  purchasePrice: 5000,
  sellingPrice: 7500,
  image: "⌨️",
},
{
  id: 12,
  name: "Wireless Mouse",
  productId: "MOUSE05",
  category: "Accessories",
  quantity: 80,
  purchasePrice: 1200,
  sellingPrice: 2000,
  image: "🖱️",
},
{
  id: 13,
  name: "Coca Cola 1.5L",
  productId: "COLA006",
  category: "Drinks",
  quantity: 200,
  purchasePrice: 150,
  sellingPrice: 180,
  image: "🥤",
},
{
  id: 14,
  name: "Orange Juice",
  productId: "JUICE07",
  category: "Drinks",
  quantity: 75,
  purchasePrice: 180,
  sellingPrice: 250,
  image: "🧃",
},
{
  id: 15,
  name: "Chocolate Cake",
  productId: "CAKE008",
  category: "Food",
  quantity: 30,
  purchasePrice: 800,
  sellingPrice: 1200,
  image: "🍰",
},
{
  id: 16,
  name: "Cooking Oil 1L",
  productId: "OIL0009",
  category: "Food",
  quantity: 0,
  purchasePrice: 450,
  sellingPrice: 550,
  image: "🫒",
},
{
  id: 17,
  name: "Nike Sports Shoes",
  productId: "NIKE010",
  category: "Fashion",
  quantity: 35,
  purchasePrice: 8000,
  sellingPrice: 11000,
  image: "👟",
},
{
  id: 18,
  name: "Leather Jacket",
  productId: "JACK011",
  category: "Fashion",
  quantity: 18,
  purchasePrice: 12000,
  sellingPrice: 16000,
  image: "🧥",
},
{
  id: 19,
  name: "Sunglasses",
  productId: "GLASS12",
  category: "Accessories",
  quantity: 60,
  purchasePrice: 1500,
  sellingPrice: 2500,
  image: "🕶️",
},
{
  id: 20,
  name: "Smart Watch",
  productId: "WATCH13",
  category: "Electronics",
  quantity: 40,
  purchasePrice: 7000,
  sellingPrice: 9500,
  image: "⌚",
},
{
  id: 21,
  name: "Football",
  productId: "BALL014",
  category: "Sports",
  quantity: 22,
  purchasePrice: 1800,
  sellingPrice: 2500,
  image: "⚽",
},
{
  id: 22,
  name: "Backpack",
  productId: "BAG0015",
  category: "Accessories",
  quantity: 55,
  purchasePrice: 2500,
  sellingPrice: 3500,
  image: "🎒",
},


];

export function InventoryProvider({ children }) {
  const [productList, setProductList] = useState(Products);
  const [sales, setSales] = useState([]);

  // Sale complete karna: stock check -> stock kam karna -> invoice banana
  const completeSale = (cart) => {
    // STEP 1: Har cart item ka stock check karo
    for (let i = 0; i < cart.length; i++) {
      const cartItem = cart[i];

      // Product list mein se wohi product dhundo
      let product = null;
      for (let j = 0; j < productList.length; j++) {
        if (productList[j].id === cartItem.id) {
          product = productList[j];
        }
      }

      // Agar product nahi mila ya stock kam hai -> error return karo
      if (product === null || cartItem.quantity > product.quantity) {
        return {
          success: false,
          message: cartItem.name + " has insufficient stock.",
        };
      }
    }

    // STEP 2: Stock kam karo (nayi list banao, purani ko direct change nahi karte)
    const updatedProducts = [];
    for (let i = 0; i < productList.length; i++) {
      const product = productList[i];
      let newQuantity = product.quantity;

      for (let j = 0; j < cart.length; j++) {
        if (cart[j].id === product.id) {
          newQuantity = product.quantity - cart[j].quantity;
        }
      }

      updatedProducts.push({ ...product, quantity: newQuantity });
    }
    setProductList(updatedProducts);

    // STEP 3: Total bill nikalo
    let total = 0;
    for (let i = 0; i < cart.length; i++) {
      total = total + cart[i].sellingPrice * cart[i].quantity;
    }

    // STEP 4: Invoice banao
    const invoice = {
      id: "INV-" + Date.now(),
      date: new Date().toISOString(),
      items: cart,
      total: total,
    };

    // STEP 5: Invoice sales list mein save karo
    setSales([...sales, invoice]);

    return { success: true, invoice: invoice };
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
