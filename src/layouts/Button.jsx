import React from "react";

const Button = ({ title, hover = true }) => {
  return (
    <button>
      <a
        href="/"
        className={`px-5 py-2 relative rounded group overflow-hidden font-medium 
          ${hover ? "bg-purple-50 text-black border-black" : "bg-red-500 text-white border-red-500"} 
          inline-block border-[1.2px] transition-all duration-300 transform hover:scale-105 hover:shadow-lg`}
      >
        {/* Hover Background Layer */}
        {hover && (
          <span className="absolute inset-0 w-full h-0 bg-red-500 opacity-90 transform translate-y-full group-hover:h-full group-hover:translate-y-0 transition-all duration-300 rounded"></span>
        )}

        {/* Button Text */}
        <span className={`relative ${hover ? "group-hover:text-white" : ""}`}>
          {title}
        </span>
      </a>
    </button>
  );
};

export default Button;
