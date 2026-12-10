import { Routes, Route } from "react-router";
import { useState } from "react";
import "./App.css";
import Navbar from "./component/Navbar";
import Inventry from "./pages/Inventry";
import Invoice from "./pages/Invoice";
import Dashboard from "./pages/Dashboard";
import Slips from "./component/Slips";

function App() {
  const [inshow, setInshow] = useState(false);
  const [prshow, setprshow] = useState(false);

  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/products" element={<Inventry />} />
        <Route path="/Slip" element={<Slips />} />
        <Route path="/invoice" element={<Invoice />} />
        <Route path="/*" element={<h1> Page Not Found </h1>} />
      </Routes>
    </>
  );
}

export default App;
