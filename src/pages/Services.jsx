import React, { useState } from "react";
import { motion } from "framer-motion";

const serviceCategories = [
  "All", "Business Cards", "Custom T-Shirts", "Posters & Banners", "Flyers & Brochures"
];

const services = [
  {
    id: 1,
    title: "Business Cards Deluxe",
    category: "Business Cards",
    images: ["/images/business-card1.jpg", "/images/business-card2.jpg", "/images/business-card3.jpg"],
    description: "Luxurious business cards for an outstanding first impression.",
    whatsappLink: "https://wa.me/1234567890?text=I'm%20interested%20in%20Business%20Cards%20Deluxe"
  },
  {
    id: 2,
    title: "Eco-Friendly Business Cards",
    category: "Business Cards",
    images: ["/images/business-card4.jpg", "/images/business-card5.jpg", "/images/business-card6.jpg"],
    description: "Environmentally friendly business cards for conscious businesses.",
    whatsappLink: "https://wa.me/1234567890?text=I'm%20interested%20in%20Eco-Friendly%20Business%20Cards"
  },
  {
    id: 3,
    title: "Custom T-Shirts - Corporate",
    category: "Custom T-Shirts",
    images: ["/images/tshirt1.jpg", "/images/tshirt2.jpg", "/images/tshirt3.jpg"],
    description: "High-quality T-shirts perfect for corporate events.",
    whatsappLink: "https://wa.me/1234567890?text=I'm%20interested%20in%20Custom%20T-Shirts%20-%20Corporate"
  },
  {
    id: 4,
    title: "Custom T-Shirts - Casual",
    category: "Custom T-Shirts",
    images: ["/images/tshirt4.jpg", "/images/tshirt5.jpg", "/images/tshirt6.jpg"],
    description: "Casual custom T-shirts for everyday wear.",
    whatsappLink: "https://wa.me/1234567890?text=I'm%20interested%20in%20Custom%20T-Shirts%20-%20Casual"
  },
  {
    id: 5,
    title: "Event Posters",
    category: "Posters & Banners",
    images: ["/images/poster1.jpg", "/images/poster2.jpg", "/images/poster3.jpg"],
    description: "Vibrant posters designed for events and promotions.",
    whatsappLink: "https://wa.me/1234567890?text=I'm%20interested%20in%20Event%20Posters"
  },
  {
    id: 6,
    title: "Promotional Banners",
    category: "Posters & Banners",
    images: ["/images/banner1.jpg", "/images/banner2.jpg", "/images/banner3.jpg"],
    description: "Eye-catching banners for promotional campaigns.",
    whatsappLink: "https://wa.me/1234567890?text=I'm%20interested%20in%20Promotional%20Banners"
  },
  {
    id: 7,
    title: "Flyers - Event Promotion",
    category: "Flyers & Brochures",
    images: ["/images/flyer1.jpg", "/images/flyer2.jpg", "/images/flyer3.jpg"],
    description: "Impactful flyers to promote your events.",
    whatsappLink: "https://wa.me/1234567890?text=I'm%20interested%20in%20Event%20Promotion%20Flyers"
  },
  {
    id: 8,
    title: "Corporate Brochures",
    category: "Flyers & Brochures",
    images: ["/images/brochure1.jpg", "/images/brochure2.jpg", "/images/brochure3.jpg"],
    description: "Professional brochures to showcase your business.",
    whatsappLink: "https://wa.me/1234567890?text=I'm%20interested%20in%20Corporate%20Brochures"
  },
  {
    id: 9,
    title: "Holiday Special Cards",
    category: "Business Cards",
    images: ["/images/holiday-card1.jpg", "/images/holiday-card2.jpg", "/images/holiday-card3.jpg"],
    description: "Festive business cards for the holiday season.",
    whatsappLink: "https://wa.me/1234567890?text=I'm%20interested%20in%20Holiday%20Special%20Cards"
  },
  {
    id: 10,
    title: "Sports Team T-Shirts",
    category: "Custom T-Shirts",
    images: ["/images/sports-tshirt1.jpg", "/images/sports-tshirt2.jpg", "/images/sports-tshirt3.jpg"],
    description: "Custom T-shirts for sports teams and clubs.",
    whatsappLink: "https://wa.me/1234567890?text=I'm%20interested%20in%20Sports%20Team%20T-Shirts"
  },
  {
    id: 11,
    title: "Wedding Posters",
    category: "Posters & Banners",
    images: ["/images/wedding-poster1.jpg", "/images/wedding-poster2.jpg", "/images/wedding-poster3.jpg"],
    description: "Elegant posters for wedding announcements.",
    whatsappLink: "https://wa.me/1234567890?text=I'm%20interested%20in%20Wedding%20Posters"
  },
  {
    id: 12,
    title: "Festival Banners",
    category: "Posters & Banners",
    images: ["/images/festival-banner1.jpg", "/images/festival-banner2.jpg", "/images/festival-banner3.jpg"],
    description: "Bright banners for festivals and celebrations.",
    whatsappLink: "https://wa.me/1234567890?text=I'm%20interested%20in%20Festival%20Banners"
  },
  {
    id: 13,
    title: "Startup Flyers",
    category: "Flyers & Brochures",
    images: ["/images/startup-flyer1.jpg", "/images/startup-flyer2.jpg", "/images/startup-flyer3.jpg"],
    description: "Creative flyers to promote your startup.",
    whatsappLink: "https://wa.me/1234567890?text=I'm%20interested%20in%20Startup%20Flyers"
  },
  {
    id: 14,
    title: "Travel Brochures",
    category: "Flyers & Brochures",
    images: ["/images/travel-brochure1.jpg", "/images/travel-brochure2.jpg", "/images/travel-brochure3.jpg"],
    description: "Engaging brochures for travel and tourism.",
    whatsappLink: "https://wa.me/1234567890?text=I'm%20interested%20in%20Travel%20Brochures"
  },
  {
    id: 15,
    title: "Minimalist Business Cards",
    category: "Business Cards",
    images: ["/images/minimal-card1.jpg", "/images/minimal-card2.jpg", "/images/minimal-card3.jpg"],
    description: "Simple and sleek business cards for modern professionals.",
    whatsappLink: "https://wa.me/1234567890?text=I'm%20interested%20in%20Minimalist%20Business%20Cards"
  },
  {
    id: 16,
    title: "Logo T-Shirts",
    category: "Custom T-Shirts",
    images: ["/images/logo-tshirt1.jpg", "/images/logo-tshirt2.jpg", "/images/logo-tshirt3.jpg"],
    description: "T-shirts featuring your brand's logo.",
    whatsappLink: "https://wa.me/1234567890?text=I'm%20interested%20in%20Logo%20T-Shirts"
  },
  {
    id: 17,
    title: "Music Concert Posters",
    category: "Posters & Banners",
    images: ["/images/concert-poster1.jpg", "/images/concert-poster2.jpg", "/images/concert-poster3.jpg"],
    description: "Posters designed for music concerts and gigs.",
    whatsappLink: "https://wa.me/1234567890?text=I'm%20interested%20in%20Music%20Concert%20Posters"
  },
  {
    id: 18,
    title: "Grand Opening Banners",
    category: "Posters & Banners",
    images: ["/images/opening-banner1.jpg", "/images/opening-banner2.jpg", "/images/opening-banner3.jpg"],
    description: "Banners for grand openings and new launches.",
    whatsappLink: "https://wa.me/1234567890?text=I'm%20interested%20in%20Grand%20Opening%20Banners"
  },
  {
    id: 19,
    title: "Corporate Event Flyers",
    category: "Flyers & Brochures",
    images: ["/images/event-flyer1.jpg", "/images/event-flyer2.jpg", "/images/event-flyer3.jpg"],
    description: "Sophisticated flyers for corporate events.",
    whatsappLink: "https://wa.me/1234567890?text=I'm%20interested%20in%20Corporate%20Event%20Flyers"
  },
  {
    id: 20,
    title: "Educational Brochures",
    category: "Flyers & Brochures",
    images: ["/images/education-brochure1.jpg", "/images/education-brochure2.jpg", "/images/education-brochure3.jpg"],
    description: "Informative brochures for educational institutions.",
    whatsappLink: "https://wa.me/1234567890?text=I'm%20interested%20in%20Educational%20Brochures"
  },
  {
    id: 21,
    title: "Luxury Business Cards",
    category: "Business Cards",
    images: ["/images/luxury-card1.jpg", "/images/luxury-card2.jpg", "/images/luxury-card3.jpg"],
    description: "Premium business cards for high-end professionals.",
    whatsappLink: "https://wa.me/1234567890?text=I'm%20interested%20in%20Luxury%20Business%20Cards"
  },
  {
    id: 22,
    title: "Fan Merchandise T-Shirts",
    category: "Custom T-Shirts",
    images: ["/images/fan-tshirt1.jpg", "/images/fan-tshirt2.jpg", "/images/fan-tshirt3.jpg"],
    description: "T-shirts for fans and followers of your brand.",
    whatsappLink: "https://wa.me/1234567890?text=I'm%20interested%20in%20Fan%20Merchandise%20T-Shirts"
  },
  {
    id: 23,
    title: "Art Exhibition Posters",
    category: "Posters & Banners",
    images: ["/images/art-poster1.jpg", "/images/art-poster2.jpg", "/images/art-poster3.jpg"],
    description: "Artistic posters for exhibitions and galleries.",
    whatsappLink: "https://wa.me/1234567890?text=I'm%20interested%20in%20Art%20Exhibition%20Posters"
  },
  {
    id: 24,
    title: "Seasonal Sale Banners",
    category: "Posters & Banners",
    images: ["/images/sale-banner1.jpg", "/images/sale-banner2.jpg", "/images/sale-banner3.jpg"],
    description: "Banners designed for seasonal sales and discounts.",
    whatsappLink: "https://wa.me/1234567890?text=I'm%20interested%20in%20Seasonal%20Sale%20Banners"
  },
  {
    id: 25,
    title: "Product Launch Flyers",
    category: "Flyers & Brochures",
    images: ["/images/launch-flyer1.jpg", "/images/launch-flyer2.jpg", "/images/launch-flyer3.jpg"],
    description: "Flyers for launching new products or services.",
    whatsappLink: "https://wa.me/1234567890?text=I'm%20interested%20in%20Product%20Launch%20Flyers"
  },
];


const Services = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [lightbox, setLightbox] = useState(null);

  const filteredServices = activeCategory === "All" ? services : services.filter(service => service.category === activeCategory);

  const openLightbox = (service) => setLightbox(service);
  const closeLightbox = () => setLightbox(null);

  return (
    <div className="text-white min-h-scree">
      {/* Hero Section */}
      <motion.div className="py-16 text-center" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1 }}>
        <h1 className="text-5xl font-bold text-yellow-400">Our Services</h1>
        <p className="mt-4 text-xl">Explore our wide range of printing services.</p>
      </motion.div>

      {/* Categories */}
      <div className="flex justify-center py-8 space-x-4">
        {serviceCategories.map(category => (
          <button key={category} className={`px-6 py-2 rounded-md text-white ${activeCategory === category ? "bg-yellow-400 text-gray-900" : "bg-gray-700 hover:bg-gray-600"}`} onClick={() => setActiveCategory(category)}>
            {category}
          </button>
        ))}
      </div>

      {/* Services Grid */}
      <div className="grid gap-8 px-8 py-16 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        {filteredServices.map(service => (
          <motion.div key={service.id} className="p-4 bg-gray-800 rounded-md shadow-md cursor-pointer" onClick={() => openLightbox(service)} initial={{ scale: 0.9, opacity: 0 }} whileInView={{ scale: 1, opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
            <div className="w-full h-48 overflow-hidden rounded-md">
              {service.images.map((img, idx) => (
                <img key={idx} src={img} alt={service.title} className={`w-full h-full object-cover transition-opacity duration-1000 ${idx === 0 ? 'opacity-100' : 'opacity-0'}`} />
              ))}
            </div>
            <h2 className="mt-4 text-2xl font-bold text-yellow-400">{service.title}</h2>
            <p className="mt-2">{service.description}</p>
            <a href={service.whatsappLink} target="_blank" rel="noopener noreferrer" className="inline-block px-6 py-3 mt-4 text-white bg-green-500 rounded-md hover:bg-green-600">
              Order via WhatsApp
            </a>
          </motion.div>
        ))}
      </div>

      {/* Lightbox */}
      {lightbox && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-80">
          <div className="w-11/12 p-6 bg-gray-800 rounded-md md:w-3/4 lg:w-1/2">
            <div className="w-full h-64 overflow-hidden rounded-md">
              {lightbox.images.map((img, idx) => (
                <img key={idx} src={img} alt={lightbox.title} className={`w-full h-full object-cover transition-opacity duration-1000 ${idx === 0 ? 'opacity-100' : 'opacity-0'}`} />
              ))}
            </div>
            <h3 className="mt-4 text-3xl font-bold text-yellow-400">{lightbox.title}</h3>
            <p className="mt-2 text-lg">{lightbox.description}</p>
            <button onClick={closeLightbox} className="absolute text-2xl text-white top-4 right-4">&times;</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Services;
