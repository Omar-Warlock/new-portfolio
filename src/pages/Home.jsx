import React from "react";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero/Hero";
import About from "../components/About/About";
import Footer from "../components/Footer";
import Contact from "../components/Contact/ContactHeader";
import Projects from "../components/projects/Projects";
import Testimonials from "../components/Testimonials/Testimonials";

export default function Home() {
  return (
    <div>
      <Navbar />
      <Hero />
      <About />
      <Projects />
      <Testimonials />
      <Contact />
      <Footer />
    </div>
  );
}
