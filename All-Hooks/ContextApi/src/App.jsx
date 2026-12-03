import { CartProvider } from "./context/CartContext";

import Navbar from "./component/Navbar";
import Products from "./component/Products";
import Cart from "./component/Cart";

function App() {
  return (
    <CartProvider>
      <Navbar />
      <Products />
      <Cart />
    </CartProvider>
  );
}

export default App;