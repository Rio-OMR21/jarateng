import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import { motion } from "framer-motion";
import BusinessLogo from "/jarateng_logo.svg";

const NavBar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: "Order", path: "/order" },
    { name: "Portfolio", path: "/portfolio" },
    { name: "Blog", path: "/blog" },
    { name: "Contact Us", path: "/contactUs" },
    { name: "About Us", path: "/aboutUs" },
  ];

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed top-0 left-0 z-50 w-full shadow-lg bg-cyan-200 dark:bg-cyan-900"
    >
      <div className="flex items-center justify-between max-w-screen-xl p-4 mx-auto">
        {/* Logo Section */}
        <NavLink to="/" className="flex items-center">
          <img src={BusinessLogo} alt="Logo" className="w-10 h-10 mr-3" />
          <motion.div
            className="text-2xl font-mokoto text-cyan-600 dark:text-cyan-400"
            whileHover={{ scale: 1.1 }}
          >
            JARATENG
          </motion.div>
        </NavLink>

        {/* Mobile Menu Toggle Button */}
        <button
          onClick={toggleMenu}
          type="button"
          className="absolute text-gray-600 top-10 right-6 md:hidden hover:bg-background-light focus:outline-none focus:ring-2 focus:ring-primary-light dark:text-black dark:hover:bg-gray-300 dark:focus:ring-primary-dark"
          aria-controls="navbar-menu"
          aria-expanded={isMenuOpen ? "true" : "false"}
        >
          <span className="sr-only">Open main menu</span>
          <svg
            className="w-5 h-5"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 17 14"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M1 1h15M1 7h15M1 13h15"
            />
          </svg>
        </button>

        {/* Menu Links */}
        <div
          className={`${
            isMenuOpen ? "block" : "hidden"
          } w-full md:flex md:w-auto md:block`}
          id="navbar-menu"
        >
          <ul className="flex font-medium border border-gray-100 rounded-lg md:flex-row md:space-x-8 md:mt-0 md:border-0 bg-cyan-300 md:bg-cyan-300 dark:bg-cyan-800">
            {navLinks.map((link) => (
              <li key={link.name} className="md:mb-0">
                <NavLink
                  to={link.path}
                  className={({ isActive }) =>
                    `block py-2 px-3 text-lg rounded ${
                      isActive
                        ? "text-blue-700 font-extrabold bg-gray-100 md:bg-transparent dark:text-black"
                        : "text-text-light hover:text-blue-700 md:hover:bg-transparent dark:text-text-dark dark:hover:text-primary"
                    }`
                  }
                >
                  {link.name}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Close Icon for Mobile Menu */}
      {isMenuOpen && (
        <button
          onClick={toggleMenu}
          className="absolute text-gray-600 top-4 right-5 md:hidden"
          aria-controls="navbar-menu"
          aria-expanded="true"
        >
          <span className="sr-only">Close main menu</span>
          <svg
            className="w-6 h-6"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>
      )}
    </motion.nav>
  );
};

export default NavBar;
