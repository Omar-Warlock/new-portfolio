import React from "react";
import { motion } from "motion/react";

export default function HeroImage({ name, imageUrl }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8, delay: 0.2 }}
      className="order-1 md:order-2 flex justify-center"
    >
      <motion.div
        animate={{ y: [0, -15, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="relative w-72 h-72 md:w-[500px] md:h-[500px]"
      >
        <div className="absolute inset-0 rounded-full border-[1px] border-[#f3e8d2]/20 scale-110" />
        <div className="absolute inset-0 rounded-full border-[1px] border-[#f3e8d2]/10 scale-125" />

        <div className="relative w-full h-full rounded-full overflow-hidden border-4 border-[#f3e8d2]/20 shadow-2xl">
          <img
            src={imageUrl}
            alt={name}
            className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
            style={{ objectPosition: "center 20%" }}
            referrerPolicy="no-referrer"
          />
        </div>
      </motion.div>
    </motion.div>
  );
}
