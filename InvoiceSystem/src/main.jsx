import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { BrowserRouter } from "react-router";
import {
  ProductProvider,
  CartProvider,
  InvoiceProvider,
} from "./context/ProductContext.jsx";

createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <StrictMode>
      <CartProvider>
        <InvoiceProvider>
          <ProductProvider>
            <App />
          </ProductProvider>
        </InvoiceProvider>
      </CartProvider>
    </StrictMode>
    ,
  </BrowserRouter>,
);
