import React from "react";
import { FaRegSmileBeam, FaHandshake, FaGlobeAsia } from "react-icons/fa";
import img from "../assets/img/about.png";

const points = [
  {
    icon: <FaRegSmileBeam className="text-white text-xl" />,
    title: "Customer First",
    desc: "We aim to make every journey smooth and enjoyable, focusing on your comfort and satisfaction.",
  },
  {
    icon: <FaHandshake className="text-white text-xl" />,
    title: "Building Trust",
    desc: "Starting strong with transparent services and reliable experiences for everyone.",
  },
  {
    icon: <FaGlobeAsia className="text-white text-xl" />,
    title: "Growing Reach",
    desc: "Our goal is to expand and provide our services to more cities, connecting people through safe rides.",
  },
];

const AboutUs = () => {
  return (
    <section
      className="flex flex-col lg:flex-row items-center gap-12 px-6 lg:px-20 py-20 bg-white"
      id="about"
    >
      {/* Left Image */}
      <div className="w-full lg:w-1/2" data-aos="zoom-in" data-aos-delay="100">
        <img
          src={img}
          alt="About UrbanRide"
        />
      </div>

      {/* Right Content */}
      <div className="w-full lg:w-1/2 space-y-6" data-aos="fade-up" data-aos-delay="200">
        <h2 className="text-4xl font-bold text-gray-900">
          About Us
        </h2>
        <p className="text-gray-600 leading-relaxed">
          Welcome to <strong>UrbanRide</strong>! We are passionate about creating
          a reliable, safe, and enjoyable experience for every traveler.
          Even as we start our journey, our focus is on learning, growing, and
          building services that truly make a difference. Join us as we grow
          and explore new horizons together.
        </p>

        {/* Points */}
        <div className="space-y-5 mt-6">
          {points.map((item, idx) => (
            <div
              key={idx}
              className="flex gap-4 items-start bg-gray-50 p-4 rounded-lg shadow-sm hover:shadow-md transition"
            >
              <div className="bg-red-500 p-3 rounded-full flex items-center justify-center">
                {item.icon}
              </div>
              <div>
                <h4 className="text-lg font-semibold text-gray-800">
                  {item.title}
                </h4>
                <p className="text-sm text-gray-600">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutUs;
