import React from "react";
import { motion } from "motion/react";
import HeroCTA from "./HeroCTA.jsx";

export default function HeroContent({ profile }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="order-2 md:order-1 space-y-8"
    >
      <div className="space-y-4">
        <h1 className="text-6xl md:text-8xl font-extrabold text-[#f3e8d2] leading-none tracking-tight">
          Hi, I'm
          <br />
          <span className="text-white">{profile.name}</span>
        </h1>

        <p className="text-2xl text-[#f3e8d2]/70 font-light tracking-wide">
          A specialized{" "}
          <span className="font-semibold text-[#f3e8d2]">{profile.title}</span>.
        </p>
      </div>

      <HeroCTA href={profile.resumeUrl} />
    </motion.div>
  );
}
