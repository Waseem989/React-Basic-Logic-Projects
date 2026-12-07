
import {
  BrowserRouter,
  Route,
  Routes,
  Navigate,
} from "react-router-dom";

import Dashboard from "./pages/Dashboard";
import Invoice from "./pages/Invoice";
import Products from "./pages/Products";
import Navbar from "./component/Navbar";

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-[#191d29]">
        <Navbar />

        {/* Application Pages */}
        <Routes>
          <Route path="/" element={<Dashboard />} />

          <Route path="/products" element={<Products />} />

          <Route path="/invoice" element={<Invoice />} />

          {/* Redirect unknown routes */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>

      </div>
    </BrowserRouter>
  );
}

export default App;
