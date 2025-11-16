import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import './styles/Homepage.css';

const words = ["Jarateng Printing ", "High-Quality Prints", "Custom Designs", "Fast Delivery", "Affordable Prices"];
const typewriterVariants = {
  hidden: { width: 0 },
  visible: {
    width: "auto",
    transition: { type: "tween", duration: 2, ease: "easeInOut" },
  },
  exit: { width: 0, transition: { type: "tween", duration: 2, ease: "easeInOut" } },
};

const Homepage = () => {
  const [wordIndex, setWordIndex] = React.useState(0);

  React.useEffect(() => {
    const interval = setInterval(() => {
      setWordIndex((prevIndex) => (prevIndex + 1) % words.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen text-text-light bg-background-light dark:bg-background-dark dark:text-text-dark">
      {/* Landing Section */}
      <motion.section
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="flex flex-col items-center justify-center h-[70vh] text-center bg-fixed bg-cover bg-tinted-image-1"
      >
        <motion.h1
          className="text-4xl font-bold text-primary sm:text-5xl"
          initial="hidden"
          animate="visible"
          exit="exit"
          variants={typewriterVariants}
          style={{ overflow: 'hidden', whiteSpace: 'nowrap' }}
          key={words[wordIndex]}
        >
          {words[wordIndex]}
        </motion.h1>
        <p className="mt-4 text-lg sm:text-xl">
          Transforming your ideas into stunning prints.
        </p>
        <div className="flex flex-wrap justify-center gap-4 mt-8">
          <Link
            to="/services"
            className="px-4 py-2 text-white rounded-md bg-cyan-600 hover:bg-cyan-700 sm:px-6 sm:py-3"
          >
            Explore Services
          </Link>
          <a
            href="https://wa.me/1234567890"
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 text-white bg-green-500 rounded-md hover:bg-green-600 sm:px-6 sm:py-3"
          >
            Order via WhatsApp
          </a>
        </div>
      </motion.section>

      {/* Services Section with Marquee */}
      <motion.section
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        className="flex items-center justify-center min-h-[55vh] px-6 bg-light-gray sm:px-12 dark:bg-dark-gray"
      >
        <div className="w-full overflow-hidden">
          <div className="text-center">
            <h2 className="mb-8 text-3xl font-bold sm:text-4xl text-primary">Services we Provide</h2>
            <p className="mb-4">See what we can do for you</p>
            <Link to="/services" className="text-primary hover:underline">
              Our Services
            </Link>
          </div>
          <div className="space-x-8 animate-marquee">
            {[1, 2, 3, 4].map((id) => (
              <Link
                key={id}
                to={`/services/${id}`}
                className="flex items-center justify-center h-40 p-4 bg-white rounded-md shadow-xl w-60 text-cyan-600 hover:bg-cyan-100 dark:bg-dark-card dark:text-text-dark hover:dark:bg-dark-hover"
              >
                Service {id}
              </Link>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Portfolio Section */}
      <motion.section
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        className="flex items-center justify-center min-h-[55vh] px-6 bg-fixed bg-cover bg-tinted-image-2 sm:px-12"
      >
        <div className="text-center">
          <h2 className="mb-8 text-3xl font-bold sm:text-4xl text-primary">Portfolio</h2>
          <p className="mb-4">See our previous works and projects.</p>
          <Link to="/portfolio" className="text-primary hover:underline">
            View Portfolio
          </Link>
        </div>
      </motion.section>

      {/* Blog Section */}
      <motion.section
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        className="flex items-center justify-center min-h-[50vh] px-6 bg-light-gray-alt sm:px-12 dark:bg-dark-gray-alt"
      >
        <div className="text-center">
          <h2 className="mb-8 text-3xl font-bold sm:text-4xl text-primary">Our Blog</h2>
          <p className="mb-4">Stay updated with the latest news and trends.</p>
          <Link to="/blog" className="text-primary hover:underline">
            Read More
          </Link>
        </div>
      </motion.section>

      {/* Contact Us Section */}
      <motion.section
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        className="flex items-center justify-center min-h-[55vh] px-6 bg-fixed bg-cover bg-tinted-image-3 sm:px-12"
      >
        <div className="text-center">
          <h2 className="mb-8 text-3xl font-bold sm:text-4xl text-primary">Contact Us</h2>
          <p className="mb-4">We’d love to hear from you. Reach out to us today.</p>
          <Link to="/contact-us" className="text-primary hover:underline">
            Get in Touch
          </Link>
        </div>
      </motion.section>
    </div>
  );
};

export default Homepage;
