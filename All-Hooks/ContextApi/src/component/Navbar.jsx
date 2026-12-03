import { useContext } from "react";
import { CartContext } from "../context/CartContext";

function Navbar() {
  const { cart } = useContext(CartContext);

  return (
    <nav>
      <h2>ShopZone</h2>

      <h3>Cart: {cart.length}</h3>
    </nav>
  );
}

export default Navbar;