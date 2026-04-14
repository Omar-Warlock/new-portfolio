import React from "react";
import { motion } from "motion/react";

const particles = [...Array(5)].map((_, i) => ({
  id: i,
  top: `${15 + i * 15}%`,
  left: i % 2 === 0 ? `${10 + i * 5}%` : "auto",
  right: i % 2 !== 0 ? `${10 + i * 5}%` : "auto",
  duration: 3 + i,
  delay: i * 0.5,
}));

export default function HeroBackground() {
  return (
    <div className="absolute inset-0 z-0">
      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          animate={{
            opacity: [0.3, 0.8, 0.3],
            scale: [1, 1.5, 1],
          }}
          transition={{
            duration: particle.duration,
            repeat: Infinity,
            delay: particle.delay,
          }}
          className="absolute w-1 h-1 bg-[#f3e8d2] rounded-full shadow-[0_0_10px_#f3e8d2]"
          style={{
            top: particle.top,
            left: particle.left,
            right: particle.right,
          }}
        />
      ))}
    </div>
  );
}
