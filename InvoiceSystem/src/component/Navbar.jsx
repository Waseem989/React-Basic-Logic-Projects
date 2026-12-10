import React from "react";
import { Link,NavLink } from "react-router";
const Navbar = () => {
  const linkClass = ({ isActive }) =>
  `rounded px-4 py-2 text-white  transition active:scale-95 ${
    isActive ? "bg-blue-600" : "hover:bg-gray-700"
  }`;
  return (
    <div className="bg-[#1f2937] p-4 ">
      <nav className="container mx-auto md:flex items-center justify-between gap-4">
        <NavLink to="/" className={linkClass}>
          Inventory Management
        </NavLink>
        <input
          type="search"
          placeholder="Search..."
          className="px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-gray-100 md:w-200 w-100 mx-auto mb-4 md:mb-0"
        />

        <NavLink
          to="/products"
          className={linkClass} 
        >
          Inventory
        </NavLink>
        <NavLink
          to="/invoice"
          className={linkClass}
        >
          Invoices
        </NavLink>
        <NavLink
          to="/Slip"
          className={linkClass}
        >
          Histry Invoic
        </NavLink>
      </nav>
    </div>
  );
};

export default Navbar;
