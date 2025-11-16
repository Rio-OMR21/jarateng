import React from "react";
import { NavLink } from "react-router-dom";
import { motion } from "framer-motion";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-8 bg-background-light text-text-light dark:bg-background-dark dark:text-text-dark max-h-[40vh]">
      <div className="container flex flex-col justify-between px-6 mx-auto md:flex-row">
        {/* Business Address */}
        <div className="mb-6 md:mb-0">
          <h2 className="mb-2 text-xl font-bold text-primary">Business Address</h2>
          <p className="text-sm">1234 Main Street</p>
          <p className="text-sm">City, State, ZIP</p>
          <p className="text-sm">Country</p>
        </div>

        {/* Quick Links */}
        <div className="mb-6 md:mb-0">
          <h2 className="mb-2 text-xl font-bold text-primary">Quick Links</h2>
          <ul className="space-y-2">
            {["Home", "Services", "Portfolio", "Order", "Contact Us", "About Us"].map((link, index) => (
              <li key={index}>
                <NavLink
                  to={`/${link.replace(/\s+/g, "").toLowerCase()}`}
                  className="text-sm hover:text-primary-light dark:hover:text-primary"
                >
                  {link}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>

        {/* Partner Companies */}
        <div className="mb-6 md:mb-0">
          <h2 className="mb-2 text-xl font-bold text-primary">Our Partners</h2>
          <div className="flex space-x-4">
            {["/path/to/logo1.png", "/path/to/logo2.png", "/path/to/logo3.png"].map((logo, index) => (
              <motion.a
                href="#"
                target="_blank"
                rel="noopener noreferrer"
                key={index}
                whileHover={{ scale: 1.1 }}
                className="block"
              >
                <img
                  src={logo}
                  alt={`Partner ${index + 1}`}
                  className="object-contain w-16 h-16 border border-gray-200 rounded-lg dark:border-gray-700"
                />
              </motion.a>
            ))}
          </div>
        </div>
      </div>

      {/* Copyright Section */}
      <div className="py-4 mt-6 text-center bg-card-light dark:bg-card-dark">
        <p className="text-sm">
          &copy; {currentYear} Jarateng Printing Service. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
