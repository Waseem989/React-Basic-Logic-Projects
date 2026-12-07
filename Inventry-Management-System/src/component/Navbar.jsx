import React from 'react'

const Navbar = () => {
  return (
    <div>
      <nav className="bg-[#1f2937] p-4">
        <div className="container mx-auto flex items-center justify-between">
          <div className="text-white text-lg font-semibold">Inventory Management</div>
          <div className="flex space-x-4">
            <a href="#" className="text-gray-300 hover:bg-gray-500 bg-gray-600 text-white px-4 py-2 rounded">Dashboard</a>
            <a href="#" className="text-gray-300  hover:bg-gray-500 bg-gray-600 text-white px-4 py-2  rounded">Products</a>
            <a href="#" className="text-gray-300  hover:bg-gray-500 bg-gray-600 text-white px-4 py-2 hover:text-white rounded">Invoices</a>
            <a href="#" className="text-gray-300  hover:bg-gray-500 bg-gray-600 text-white px-4 py-2  rounded">Profile Coming Soon</a>
          </div>
        </div>
      </nav>
    </div>
  )
}

export default Navbar
