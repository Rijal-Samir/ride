import React, { useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import Brands from "./components/Brands.jsx";
import Process from "./components/Process.jsx";
import Cars from "./components/Cars.jsx";
import AboutUs from "./components/AboutUs.jsx";
import BlogList from "./components/BlogList.jsx";
import BlogDetail from "./components/BlogDetails.jsx";
import Review from "./components/Review.jsx";
import Footer from "./components/Footer.jsx";
import Contact from "./components/Contact.jsx";
import Aos from "aos";
import "aos/dist/aos.css";

const Home = () => (
  <>
    <Hero />
    <Brands />
    <Process />
    <Cars />
    <AboutUs />
    <Review />
  </>
);

const App = () => {
  useEffect(() => {
    Aos.init({ duration: 1000, once: true });
  }, []);

  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<AboutUs />} />
        <Route path="/blogs" element={<BlogList />} />
        <Route path="/blogs/:id" element={<BlogDetail />} />
        <Route path="/cars" element={<Cars />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
      <Footer />
    </>
  );
};

export default App;
