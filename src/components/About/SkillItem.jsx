import React from "react";
import { motion } from "motion/react";

export default function SkillItem({ skill, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.4, delay: Math.min(index * 0.05, 0.25) }}
      className="flex flex-col items-center text-center gap-3"
    >
      <div className="w-16 h-16 md:w-20 md:h-20 flex items-center justify-center">
        <img
          src={skill.icon}
          alt={skill.name}
          className="w-full h-full object-contain transition-transform duration-300 hover:scale-105"
        />
      </div>

      <span className="text-xs md:text-sm font-medium uppercase tracking-wide">
        {skill.name}
      </span>
    </motion.div>
  );
}
