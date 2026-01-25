import React from "react";
import {
  SiTata,
  SiSuzuki,
  SiHonda,
  SiMahindra,
  SiHyundai,
  SiToyota,
} from "react-icons/si";

const brands = [
  { name: "Tata", icon: <SiTata size={32} /> },
  { name: "Suzuki", icon: <SiSuzuki size={32} /> },
  { name: "Honda", icon: <SiHonda size={32} /> },
  { name: "Mahindra", icon: <SiMahindra size={32} /> },
  { name: "Hyundai", icon: <SiHyundai size={32} /> },
  { name: "Toyota", icon: <SiToyota size={32} /> },
  { name: "Bolero", icon: <span className="text-xl font-bold">B</span> }, // Placeholder for Bolero
];

const Brands = () => {
  return (
    <section className="bg-[#f9fafb] py-14 px-5 lg:px-14">
      <div className="max-w-[1300px] mx-auto">
        {/* Heading + Button */}
        <div className="flex items-center justify-between mb-10">
          <h2
            className="text-2xl lg:text-3xl font-bold"
            data-aos="fade-up"
            data-aos-delay="100"
          >
            Explore Our Popular Brands in Nepal
          </h2>
          <a
            href="/"
            className="hidden md:flex items-center gap-1 text-sm text-gray-600 hover:text-red-500 transition"
            data-aos="fade-up"
            data-aos-delay="100"
          >
            Show All Brands
          </a>
        </div>

        {/* Brand Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-4">
          {brands.map((brand, index) => (
            <div
              key={brand.name}
              className="bg-white rounded-xl p-5 flex flex-col items-center justify-center gap-3 shadow-sm hover:shadow-md transition"
              data-aos="fade-up"
              data-aos-delay={index * 100}
            >
              <div className="text-gray-800">{brand.icon}</div>
              <p className="text-sm font-medium">{brand.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Brands;
