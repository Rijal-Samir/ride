// src/components/Contact.jsx
import React, { useState } from "react";
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // You can add API/backend logic here
    alert("Message sent successfully!");
    setFormData({ name: "", email: "", subject: "", message: "" });
  };

  return (
    <section className="py-16 px-5 lg:px-14 bg-gray-50" id="contact">
      <div className="max-w-4xl mx-auto space-y-12">
        <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">
          Contact Us
        </h2>

        {/* Contact Options */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div className="flex flex-col items-center gap-2 p-6 bg-white rounded-xl shadow-lg hover:shadow-xl transition">
            <FaPhoneAlt className="text-red-500 text-3xl mb-2" />
            <h3 className="font-semibold text-lg">Phone</h3>
            <p className="text-gray-600">+(977) 9808252226</p>
          </div>
          <div className="flex flex-col items-center gap-2 p-6 bg-white rounded-xl shadow-lg hover:shadow-xl transition">
            <FaEnvelope className="text-red-500 text-3xl mb-2" />
            <h3 className="font-semibold text-lg">Email</h3>
            <p className="text-gray-600">support@urbanride.com</p>
          </div>
          <div className="flex flex-col items-center gap-2 p-6 bg-white rounded-xl shadow-lg hover:shadow-xl transition">
            <FaMapMarkerAlt className="text-red-500 text-3xl mb-2" />
            <h3 className="font-semibold text-lg">Address</h3>
            <p className="text-gray-600">
              Samakhusi, NCMT College, Kathmandu, Nepal
            </p>
          </div>
        </div>

        {/* Contact Form */}
        <form
          onSubmit={handleSubmit}
          className="bg-white shadow-lg rounded-xl p-6 space-y-4"
        >
          <div className="flex flex-col md:flex-row gap-4">
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Your Name"
              className="w-full md:w-1/2 border p-3 rounded focus:outline-none focus:ring-2 focus:ring-red-500"
              required
            />
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Your Email"
              className="w-full md:w-1/2 border p-3 rounded focus:outline-none focus:ring-2 focus:ring-red-500"
              required
            />
          </div>
          <input
            type="text"
            name="subject"
            value={formData.subject}
            onChange={handleChange}
            placeholder="Subject"
            className="w-full border p-3 rounded focus:outline-none focus:ring-2 focus:ring-red-500"
            required
          />
          <textarea
            name="message"
            value={formData.message}
            onChange={handleChange}
            rows="5"
            placeholder="Write your message here"
            className="w-full border p-3 rounded focus:outline-none focus:ring-2 focus:ring-red-500"
            required
          ></textarea>
          <button
            type="submit"
            className="bg-red-500 text-white w-full p-3 rounded hover:bg-red-600 transition"
          >
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
};

export default Contact;
