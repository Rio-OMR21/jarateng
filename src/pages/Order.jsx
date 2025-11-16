import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const services = [
  "Business Cards",
  "Posters",
  "Brochures",
  "Custom T-Shirts",
  "Flyers",
  "Banners",
  "Mugs & Cups",
];

const Order = () => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    description: "",
    file: null,
  });
  const [errors, setErrors] = useState({});
  const [successMessage, setSuccessMessage] = useState("");

  const validateStep = () => {
    let validationErrors = {};
    if (step === 1) {
      if (!formData.name.trim()) validationErrors.name = "Name is required.";
      if (!formData.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email))
        validationErrors.email = "Valid email is required.";
      if (!formData.phone.trim() || !/^\d{10,15}$/.test(formData.phone))
        validationErrors.phone = "Valid phone number is required.";
    } else if (step === 2) {
      if (!formData.service.trim()) validationErrors.service = "Please select a service.";
      if (!formData.description.trim()) validationErrors.description = "Description is required.";
    }
    setErrors(validationErrors);
    return Object.keys(validationErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep()) setStep((prevStep) => prevStep + 1);
  };

  const handleBack = () => setStep((prevStep) => prevStep - 1);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleFileChange = (e) => {
    setFormData({ ...formData, file: e.target.files[0] });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSuccessMessage("Your order has been submitted! We will contact you soon.");
    setFormData({
      name: "",
      email: "",
      phone: "",
      service: "",
      description: "",
      file: null,
    });
    setStep(1);
  };

  const generateWhatsAppMessage = () => {
    const baseUrl = `https://wa.me/255123456789`;
    const text = `Hi Jatateng Printing! I want to order the following:
    - Name: ${formData.name}
    - Email: ${formData.email}
    - Phone: ${formData.phone}
    - Service: ${formData.service}
    - Description: ${formData.description}`;
    return `${baseUrl}?text=${encodeURIComponent(text)}`;
  };

  return (
    <div className="min-h-screen text-white">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
        className="py-16 text-center"
      >
        <h1 className="text-5xl font-bold text-yellow-400">Place Your Order</h1>
        <p className="mt-4 text-xl">
          Complete the form below to request our printing services. We'll get back to you as soon as possible!
        </p>
      </motion.div>

      <motion.div
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1 }}
        className="max-w-4xl p-8 mx-auto bg-gray-800 rounded-md shadow-md"
      >
        <form onSubmit={handleSubmit}>
          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ x: -300, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: 300, opacity: 0 }}
                transition={{ duration: 0.5 }}
              >
                <h2 className="mb-4 text-2xl font-bold">Contact Information</h2>
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                  <div>
                    <label className="block mb-2 text-sm font-bold" htmlFor="name">
                      Full Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      id="name"
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full p-2 text-white bg-gray-700 rounded-md focus:outline-none"
                    />
                    {errors.name && <p className="text-sm text-red-500">{errors.name}</p>}
                  </div>
                  <div>
                    <label className="block mb-2 text-sm font-bold" htmlFor="email">
                      Email
                    </label>
                    <input
                      type="email"
                      name="email"
                      id="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full p-2 text-white bg-gray-700 rounded-md focus:outline-none"
                    />
                    {errors.email && <p className="text-sm text-red-500">{errors.email}</p>}
                  </div>
                  <div>
                    <label className="block mb-2 text-sm font-bold" htmlFor="phone">
                      Phone
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      id="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full p-2 text-white bg-gray-700 rounded-md focus:outline-none"
                    />
                    {errors.phone && <p className="text-sm text-red-500">{errors.phone}</p>}
                  </div>
                </div>
              </motion.div>
            )}
            {step === 2 && (
              <motion.div
                key="step2"
                initial={{ x: -300, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: 300, opacity: 0 }}
                transition={{ duration: 0.5 }}
              >
                <h2 className="mb-4 text-2xl font-bold">Order Details</h2>
                <div className="grid grid-cols-1 gap-6">
                  <div>
                    <label className="block mb-2 text-sm font-bold" htmlFor="service">
                      Service
                    </label>
                    <select
                      name="service"
                      id="service"
                      value={formData.service}
                      onChange={handleChange}
                      className="w-full p-2 text-white bg-gray-700 rounded-md focus:outline-none"
                    >
                      <option value="">Select a Service</option>
                      {services.map((service, index) => (
                        <option key={index} value={service}>
                          {service}
                        </option>
                      ))}
                    </select>
                    {errors.service && <p className="text-sm text-red-500">{errors.service}</p>}
                  </div>
                  <div>
                    <label className="block mb-2 text-sm font-bold" htmlFor="description">
                      Description
                    </label>
                    <textarea
                      name="description"
                      id="description"
                      value={formData.description}
                      onChange={handleChange}
                      className="w-full p-2 text-white bg-gray-700 rounded-md focus:outline-none"
                      rows="4"
                    />
                    {errors.description && (
                      <p className="text-sm text-red-500">{errors.description}</p>
                    )}
                  </div>
                </div>
              </motion.div>
            )}
            {step === 3 && (
              <motion.div
                key="step3"
                initial={{ x: -300, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: 300, opacity: 0 }}
                transition={{ duration: 0.5 }}
              >
                <h2 className="mb-4 text-2xl font-bold">Upload Files</h2>
                <div>
                  <label className="block mb-2 text-sm font-bold" htmlFor="file">
                    Upload File (Optional)
                  </label>
                  <input
                    type="file"
                    name="file"
                    id="file"
                    onChange={handleFileChange}
                    className="w-full p-2 text-white bg-gray-700 rounded-md focus:outline-none"
                  />
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="flex justify-between mt-8">
            {step > 1 && (
              <button
                type="button"
                onClick={handleBack}
                className="px-6 py-2 text-white bg-gray-600 rounded-md hover:bg-gray-700"
              >
                Back
              </button>
            )}
            {step < 3 && (
              <button
                type="button"
                onClick={handleNext}
                className="px-6 py-2 text-gray-900 bg-yellow-400 rounded-md hover:bg-yellow-500"
              >
                Next
              </button>
            )}
            {step === 3 && (
              <button
                type="submit"
                className="px-6 py-2 text-white bg-green-500 rounded-md hover:bg-green-600"
              >
                Submit
              </button>
            )}
          </div>
        </form>
      </motion.div>
    </div>
  );
};

export default Order;
