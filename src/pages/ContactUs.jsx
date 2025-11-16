import React from "react";
import { motion } from "framer-motion";

const ContactUs = () => {
  return (
    <div className="min-h-screen text-white ">
      {/* Hero Section */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
        className="py-16 text-center"
      >
        <h1 className="text-5xl font-bold text-yellow-400">Contact Us</h1>
        <p className="mt-4 text-xl">
          We're here to help! Get in touch with us anytime.
        </p>
      </motion.div>

      {/* Contact Information */}
      <div className="grid gap-8 px-8 py-16 md:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="p-6 bg-gray-800 rounded-md shadow-md"
        >
          <h2 className="text-3xl font-bold text-yellow-400">Contact Info</h2>
          <p className="mt-4">
            <strong>Phone:</strong> +255 123 456 789
          </p>
          <p className="mt-2">
            <strong>Email:</strong> contact@jatatengprinting.com
          </p>
          <p className="mt-2">
            <strong>Address:</strong> 123 Printing Street, Zanzibar, TZ
          </p>
          <a
            href="https://wa.me/255123456789?text=Hi%20Jatateng%20Printing!"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-6 py-3 mt-6 text-white bg-green-500 rounded-md hover:bg-green-600"
          >
            Chat with us on WhatsApp
          </a>
        </motion.div>

        {/* Contact Form */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="p-6 bg-gray-800 rounded-md shadow-md"
        >
          <h2 className="text-3xl font-bold text-yellow-400">Send a Message</h2>
          <form className="mt-4 space-y-4">
            <input
              type="text"
              placeholder="Your Name"
              className="w-full p-3 text-white bg-gray-700 rounded-md"
            />
            <input
              type="email"
              placeholder="Your Email"
              className="w-full p-3 text-white bg-gray-700 rounded-md"
            />
            <textarea
              placeholder="Your Message"
              className="w-full p-3 text-white bg-gray-700 rounded-md"
              rows="5"
            ></textarea>
            <button
              type="submit"
              className="px-6 py-3 font-bold text-gray-900 bg-yellow-400 rounded-md hover:bg-yellow-500"
            >
              Send Message
            </button>
          </form>
        </motion.div>
      </div>

      {/* Map Section */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        className="px-8 py-16"
      >
        <h2 className="text-3xl font-bold text-center text-yellow-400">
          Find Us Here
        </h2>
        <iframe
          className="w-full mt-8 rounded-md shadow-md h-96"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3182.7751633131834!2d39.209292115589865!3d-6.165426195545803!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x185c4c1734b7d89f%3A0xaaf2d60f56473b18!2sZanzibar!5e0!3m2!1sen!2stz!4v1698888888888!5m2!1sen!2stz"
          allowFullScreen=""
          loading="lazy"
        ></iframe>
      </motion.div>
    </div>
  );
};

export default ContactUs;
