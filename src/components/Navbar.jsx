import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import {
  SignedIn,
  SignedOut,
  SignInButton,
  UserButton,
} from "@clerk/clerk-react";
import { CgMenu, CgClose } from "react-icons/cg";

const Navbar = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    { name: "Home", path: "/" },
    { name: "About Us", path: "/about" },
    { name: "Our Cars", path: "/cars" },
    { name: "Blog", path: "/blogs" }, // ✅ fixed path
    { name: "Contact Us", path: "/contact" },
  ];

  return (
    <header className="flex justify-between items-center px-5 py-3.5 lg:px-14 bg-white shadow-md sticky top-0 z-50">
      {/* Logo */}
      <div>
        <span className="font-extrabold text-2xl text-red-500">
          UrbanRide<span className="text-black">.</span>
        </span>
      </div>

      {/* Desktop Nav */}
      <nav className="hidden lg:flex gap-10">
        {navItems.map((item, index) => (
          <NavLink
            key={index}
            to={item.path}
            onClick={() => setActiveIndex(index)}
            className={`relative font-semibold px-3 py-2 rounded-md transition-transform duration-300
              ${
                activeIndex === index
                  ? "text-transparent bg-clip-text bg-gradient-to-r from-red-400 via-pink-500 to-orange-400 shadow-lg"
                  : "text-gray-800 hover:text-transparent hover:bg-clip-text hover:bg-gradient-to-r hover:from-red-400 hover:via-pink-500 hover:to-orange-400 hover:shadow-lg hover:scale-105"
              }`}
          >
            {item.name}
          </NavLink>
        ))}
      </nav>

      {/* Auth Buttons (Desktop) */}
      <div className="hidden lg:flex w-[130px] justify-end items-center">
        <SignedOut>
          <SignInButton mode="redirect">
            <button className="bg-gradient-to-r from-orange-400 to-pink-500 text-white px-2 py-3 rounded-lg shadow-md hover:shadow-xl transition-transform duration-300 ease-in-out">
              Login / Signup
            </button>
          </SignInButton>
        </SignedOut>
        <SignedIn>
          <UserButton afterSignOutUrl="/" />
        </SignedIn>
      </div>

      {/* Mobile Menu Button */}
      <div className="lg:hidden">
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="text-3xl text-gray-700"
        >
          {menuOpen ? <CgClose /> : <CgMenu />}
        </button>
      </div>

      {/* Mobile Nav */}
      {menuOpen && (
        <div className="absolute top-16 left-0 w-full bg-white shadow-md flex flex-col items-center py-6 gap-6 lg:hidden z-40">
          {navItems.map((item, index) => (
            <NavLink
              key={index}
              to={item.path}
              onClick={() => {
                setActiveIndex(index);
                setMenuOpen(false); // close menu after click
              }}
              className={`relative font-semibold text-lg px-3 py-2 rounded-md transition duration-300
                ${
                  activeIndex === index
                    ? "text-transparent bg-clip-text bg-gradient-to-r from-red-400 via-pink-500 to-orange-400"
                    : "text-gray-800 hover:text-transparent hover:bg-clip-text hover:bg-gradient-to-r hover:from-red-400 hover:via-pink-500 hover:to-orange-400"
                }`}
            >
              {item.name}
            </NavLink>
          ))}

          {/* Auth Buttons (Mobile) */}
          <div className="flex flex-col items-center gap-3 w-full px-6">
            <SignedOut>
              <SignInButton mode="redirect">
                <button className="bg-gradient-to-r from-orange-400 to-pink-500 text-white w-full py-3 rounded-lg shadow-md hover:shadow-xl transition-transform duration-300 ease-in-out">
                  Login / Signup
                </button>
              </SignInButton>
            </SignedOut>
            <SignedIn>
              <UserButton afterSignOutUrl="/" />
            </SignedIn>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
