import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import NavBar from "./components/NavBar";
import Footer from "./components/Footer";
import Homepage from "./pages/Homepage";
import Services from "./pages/Services";
import AboutUs from "./pages/AboutUs";
import ContactUs from "./pages/ContactUs";
import Portfolio from "./pages/Portfolio";
import Blog from "./pages/Blog";
import Order from "./pages/Order";

const App = () => {
  return (
    <Router>
      <NavBar />
      <div className="pt-16"> {/* Padding to avoid overlap with fixed navbar */}
        <Routes>
          <Route path="/" element={<Homepage />} />
          <Route path="/services" element={<Services />} />
          <Route path="/aboutUs" element={<AboutUs />} />
          <Route path="/contactUs" element={<ContactUs />} />
          <Route path="/portfolio" element={<Portfolio />} />
          <Route path="/order" element={<Order />} />
          <Route path="/blog" element={<Blog />} />
        </Routes>
      </div>
      <Footer/>
    </Router>
  );
};

export default App;
