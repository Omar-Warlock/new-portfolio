import React from "react";
import { motion } from "motion/react";

export default function AboutContent({ about }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.7 }}
      className="space-y-8 max-w-[620px]"
    >
      <h2 className="text-4xl md:text-5xl lg:text-6xl font-black uppercase tracking-tighter">
        About me
      </h2>

      <div className="space-y-6 text-lg md:text-xl leading-relaxed font-medium">
        <p className="opacity-80">{about.description}</p>
        <p className="opacity-80">{about.journey}</p>
        <p className="opacity-80 border-l-4 border-[#083344] pl-5 italic">
          "{about.quote}"
        </p>
      </div>

      <div className="pt-2">
        <a
          href="#"
          className="inline-block bg-[#083344] text-[#f3e8d2] px-8 py-3 rounded-full font-bold transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
        >
          View Full Journey
        </a>
      </div>
    </motion.div>
  );
}
