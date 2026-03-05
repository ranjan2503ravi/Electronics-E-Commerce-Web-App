import React from "react";
import { Link } from "react-router-dom";

const NavBar = () => {
  return (
    <nav className="bg-white shadow-md px-10 py-4 flex justify-between items-center sticky top-0 z-50">
      <h1 className="text-2xl font-bold text-gray-800">Shopping Cart</h1>
      <div className="flex gap-6">
        <Link
          to="/"
          className="text-gray-700 font-medium hover:text-blue-600 transition"
        >
          Home
        </Link>
        <Link
          to="/cart"
          className="text-gray-700 font-medium hover:text-blue-600 transition"
        >
          Cart
        </Link>
      </div>
    </nav>
  );
};

export default NavBar;
