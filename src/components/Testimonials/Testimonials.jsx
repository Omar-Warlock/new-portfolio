import React from "react";
import { profileData } from "../../data/data";
import TestimonialsHeader from "./TestimonialsHeader";
import TestimonialsSlider from "./TestimonialsSlider";

export default function Testimonials() {
  return (
    <section id="testimonials" className="bg-[#083344] py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <TestimonialsHeader />
        <TestimonialsSlider testimonials={profileData.testimonials} />
      </div>
    </section>
  );
}
