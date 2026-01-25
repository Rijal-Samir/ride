// src/components/BookingModal.jsx
import React, { useState } from "react";

const BookingModal = ({ car, onClose }) => {
  if (!car) return null; // ✅ Guard: don't render if car is undefined

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    date: "",
    days: 1,
  });
  const [booked, setBooked] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleDaysChange = (e) => {
    const days = parseInt(e.target.value);
    setFormData({ ...formData, days: days >= 1 ? days : 1 });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setBooked(true);
  };

  return (
    <>
      {/* Blurred background */}
      <div className="fixed inset-0 backdrop-blur-sm bg-black/30 z-40"></div>

      <div className="fixed inset-0 flex justify-center items-center z-50 p-4">
        <div className="bg-white p-6 md:p-8 rounded-2xl shadow-2xl w-full max-w-md relative">
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-3 right-3 text-gray-500 hover:text-red-500 transition"
          >
            ✕
          </button>

          {!booked ? (
            <>
              <h2 className="text-2xl font-bold mb-5 text-gray-800">
                Book {car?.name}
              </h2>
              <form onSubmit={handleSubmit} className="space-y-4">
                <input
                  type="text"
                  name="name"
                  placeholder="Your Name"
                  onChange={handleChange}
                  className="w-full border p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
                <input
                  type="email"
                  name="email"
                  placeholder="Your Email"
                  onChange={handleChange}
                  className="w-full border p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
                <input
                  type="date"
                  name="date"
                  onChange={handleChange}
                  className="w-full border p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
                <div className="flex items-center gap-2">
                  <label className="font-medium">Days:</label>
                  <input
                    type="number"
                    name="days"
                    min="1"
                    value={formData.days}
                    onChange={handleDaysChange}
                    className="w-20 border p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  />
                  <span className="ml-auto font-bold text-red-500">
                    Total: ${formData.days * (car?.price || 0)}
                  </span>
                </div>
                <button
                  type="submit"
                  className="w-full bg-red-500 text-white p-2 rounded hover:bg-red-600 transition"
                >
                  Confirm Booking
                </button>
              </form>
            </>
          ) : (
            // 🎉 Unique cart section after booking
            <div className="space-y-5">
              <h2 className="text-2xl font-bold text-green-600">
                Booking Confirmed ✅
              </h2>
              <div className="flex flex-col gap-3 bg-gray-50 rounded-xl p-4 shadow-md">
                <img
                  src={car?.img}
                  alt={car?.name}
                  className="w-full h-40 object-cover rounded-lg"
                />
                <div className="flex justify-between items-center">
                  <h3 className="text-lg font-semibold">{car?.name}</h3>
                  <span className="text-red-500 font-bold">
                    ${formData.days * (car?.price || 0)}
                  </span>
                </div>
                <p className="text-gray-600">Booked by: {formData.name}</p>
                <p className="text-gray-600">Email: {formData.email}</p>
                <p className="text-gray-600">Start Date: {formData.date}</p>
                <p className="text-gray-600">Days: {formData.days}</p>
              </div>
              <button
                onClick={onClose}
                className="w-full bg-gray-800 text-white p-2 rounded hover:bg-gray-900 transition"
              >
                Close
              </button>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default BookingModal;
