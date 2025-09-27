
import React from "react";

import Navbar from "../components/Navbar";
import Hero from "./Hero";
import Features from "./Features";
import Testimonials from "./Testimonials";
import Footer from "../components/Footer";

const HomePage = () => {
  return (
    <div>
  <Navbar />
  <Hero />
  <Features />
  <Testimonials />
  <Footer />
    </div>
  );
};

export default HomePage;
