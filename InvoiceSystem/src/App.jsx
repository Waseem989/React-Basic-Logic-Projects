import { Routes, Route } from "react-router";
import { useState } from "react";
import "./App.css";
import Navbar from "./component/Navbar";
import Inventry from "./pages/Inventry";
import Invoice from "./pages/Invoice";
import Dashboard from "./pages/Dashboard";
import Add from "./component/Add";

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/products" element={<Inventry />} />

        <Route path="/invoice" element={<Invoice />} />
      </Routes>
    </>
  );
}

export default App;
