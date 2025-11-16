import React from "react";
import { motion } from "framer-motion";

const AboutUs = () => {
  return (
    <div className="min-h-screen text-white ">
      {/* Hero Section */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
        className="py-16 text-center"
      >
        <h1 className="text-5xl font-bold text-yellow-400">About Us</h1>
        <p className="mt-4 text-xl">
          Empowering creativity through premium printing services.
        </p>
      </motion.div>

      {/* Company Details */}
      <div className="px-8 py-16">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="max-w-4xl mx-auto text-center"
        >
          <h2 className="text-3xl font-bold text-yellow-400">Our Mission</h2>
          <p className="mt-4">
            To provide high-quality printing services that transform ideas into
            impactful visuals, empowering businesses and individuals alike.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="max-w-4xl mx-auto mt-12 text-center"
        >
          <h2 className="text-3xl font-bold text-yellow-400">Our Vision</h2>
          <p className="mt-4">
            To become a leader in the printing industry, recognized for
            innovation, quality, and exceptional customer service.
          </p>
        </motion.div>
      </div>

      {/* Team Section */}
      <div className="px-8 py-16 bg-gray-800">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="text-center"
        >
          <h2 className="text-4xl font-bold text-yellow-400">Meet Our Team</h2>
          <p className="mt-4">
            A group of passionate professionals dedicated to your success.
          </p>
        </motion.div>

        <div className="grid gap-8 mt-8 md:grid-cols-2 lg:grid-cols-3">
          <TeamMember
            name="Wambura Ryaga"
            role="Founder & CEO"
            image="/images/team-john.jpg" // Placeholder image
          />
          <TeamMember
            name="Orina Ryaga"
            role="Support & Creative Director"
            image="/images/team-jane.jpg" // Placeholder image
          />
          <TeamMember
            name="Nelson Ryaga"
            role="Mwenyekiti & Production Manager"
            image="/images/team-michael.jpg" // Placeholder image
          />
          <TeamMember
            name="Godliver Ryaga"
            role="Design Director"
            image="/images/team-michael.jpg" // Placeholder image
          />
          <TeamMember
            name="Yusuf Ryaga"
            role="Legal service Director"
            image="/images/team-michael.jpg" // Placeholder image
          />
        </div>
      </div>
    </div>
  );
};

const TeamMember = ({ name, role, image }) => (
  <motion.div
    whileHover={{ scale: 1.05 }}
    className="p-6 text-center bg-gray-700 rounded-md shadow-md"
  >
    <img
      src={image}
      alt={name}
      className="object-cover w-24 h-24 mx-auto rounded-full"
    />
    <h3 className="mt-4 text-xl font-bold">{name}</h3>
    <p className="mt-2 text-yellow-400">{role}</p>
  </motion.div>
);

export default AboutUs;
