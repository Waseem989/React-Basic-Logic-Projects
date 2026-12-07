
import { Link, NavLink } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="bg-[#1f2937] p-4">
      <div className="container mx-auto flex items-center justify-between">

        {/* Logo */}
        <div className="text-lg font-semibold text-white">
          Inventory Management
        </div>

        {/* Navigation */}
        <div className="flex space-x-4">

          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `rounded px-4 py-2 text-white ${
                isActive ? "bg-blue-600" : "bg-gray-600 hover:bg-gray-500"
              }`
            }
          >
            Dashboard
          </NavLink>

          <NavLink
            to="/products"
            className={({ isActive }) =>
              `rounded px-4 py-2 text-white ${
                isActive ? "bg-blue-600" : "bg-gray-600 hover:bg-gray-500"
              }`
            }
          >
            Products
          </NavLink>

          <NavLink
            to="/invoice"
            className={({ isActive }) =>
              `rounded px-4 py-2 text-white ${
                isActive ? "bg-blue-600" : "bg-gray-600 hover:bg-gray-500"
              }`
            }
          >
            Invoices
          </NavLink>

          <span className="rounded bg-gray-600 px-4 py-2 text-gray-300">
            Profile Coming Soon
          </span>

        </div>
      </div>
    </nav>
  );
};

export default Navbar;
