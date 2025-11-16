import React from "react";
import { motion } from "framer-motion";

const projects = [
  {
    id: 1,
    title: "Business Card Design",
    image: "/images/business-card-main.jpg",
    description: "Elegant and professional business card designs.",
    details: "Designed for a local startup focusing on eco-friendly solutions.",
    gallery: [
      "/images/business-card1.jpg",
      "/images/business-card2.jpg",
      "/images/business-card3.jpg"
    ]
  },
  {
    id: 2,
    title: "Custom T-Shirt Printing",
    image: "/images/tshirt-main.jpg",
    description: "Creative custom T-shirt designs for all occasions.",
    details: "Printed T-shirts for a sports event showcasing team spirit.",
    gallery: [
      "/images/tshirt1.jpg",
      "/images/tshirt2.jpg",
      "/images/tshirt3.jpg"
    ]
  },
  {
    id: 3,
    title: "Event Poster Design",
    image: "/images/poster-main.jpg",
    description: "Vivid and eye-catching posters for events.",
    details: "Posters created for a music festival with a vibrant theme.",
    gallery: [
      "/images/poster1.jpg",
      "/images/poster2.jpg",
      "/images/poster3.jpg"
    ]
  },
  {
    id: 4,
    title: "Corporate Brochure",
    image: "/images/brochure-main.jpg",
    description: "Informative and sleek brochures for businesses.",
    details: "Developed for a corporate client in the finance sector.",
    gallery: [
      "/images/brochure1.jpg",
      "/images/brochure2.jpg",
      "/images/brochure3.jpg"
    ]
  },
  {
    id: 5,
    title: "Promotional Banner",
    image: "/images/banner-main.jpg",
    description: "Large, impactful banners for promotional purposes.",
    details: "Designed for a retail brand's seasonal sale campaign.",
    gallery: [
      "/images/banner1.jpg",
      "/images/banner2.jpg",
      "/images/banner3.jpg"
    ]
  }
];


const Portfolio = () => {
  return (
    <div className="min-h-screen text-white">
      <motion.div className="py-16 text-center" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1 }}>
        <h1 className="text-5xl font-bold text-yellow-400">Our Portfolio</h1>
        <p className="mt-4 text-xl">Explore our range of completed projects and creative designs.</p>
      </motion.div>

      <div className="grid gap-8 px-8 py-16 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        {projects.map(project => (
          <motion.div key={project.id} className="p-4 transition-all duration-300 transform bg-gray-800 rounded-md shadow-md hover:shadow-lg hover:scale-105">
            <img src={project.image} alt={project.title} className="object-cover w-full h-48 rounded-md" />
            <h3 className="mt-4 text-2xl font-bold text-yellow-400">{project.title}</h3>
            <p className="mt-2">{project.description}</p>
            <p className="mt-2 text-sm text-gray-300">{project.details}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Portfolio;
