import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
const logo = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <nav className="bg-[#38A0F2] text-white p-4 sticky top-0 z-50">
      <div className="container mx-auto flex justify-between items-center">
        <NavLink to="/" className="flex items-center space-x-2">
    <img
  src={logo}
  alt="Power FN Logo - Pompa Termike Kosove"
  className="h-10 w-10 object-contain"
  style={{ filter: 'brightness(0) invert(1)' }}
/>

          <span className="text-3xl font-bold">Power FN</span>
        </NavLink>

        <button
          className="md:hidden focus:outline-none"
          onClick={toggleMenu}
          aria-label="Toggle menu"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d={isOpen ? 'M6 18L18 6M6 6l12 12' : 'M4 6h16M4 12h16m-7 6h7'}
            />
          </svg>
        </button>

        <ul className="hidden md:flex space-x-6">
          <li>
            <NavLink
              to="/"
              className={({ isActive }) =>
                isActive ? 'text-blue-300 font-semibold' : 'hover:text-blue-300'
              }
            >
              Kryefaqja
            </NavLink>
          </li>
        </ul>
      </div>

      <div
        className={`md:hidden bg-[#38A0F2] transition-all duration-300 ease-in-out z-20 ${
          isOpen ? 'max-h-64 opacity-100' : 'max-h-0 opacity-0 overflow-hidden'
        }`}
      >
        <ul className="flex flex-col items-center py-4 space-y-4">
          <li>
            <NavLink
              to="/"
              onClick={toggleMenu}
              className={({ isActive }) =>
                isActive ? 'text-blue-300 font-semibold' : 'hover:text-blue-300'
              }
            >
              Kryefaqja
            </NavLink>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
