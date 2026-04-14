import React from "react";
import { motion } from "motion/react";
import { Quote } from "lucide-react";

export default function TestimonialCard({ testimonial }) {
  const featured = testimonial.featured;

  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45 }}
      className={`h-full rounded-[28px] p-6 md:p-8 flex flex-col justify-between min-h-[320px] transition-all duration-300 ${
        featured
          ? "bg-[#f3e8d2] text-[#083344] shadow-2xl shadow-black/10"
          : "bg-white/5 border border-white/10 text-[#f3e8d2]"
      }`}
    >
      <div className="space-y-6">
        <div className={featured ? "text-[#083344]/20" : "text-[#f3e8d2]/20"}>
          <Quote className="w-10 h-10 fill-current" />
        </div>

        <p
          className={`leading-relaxed ${
            featured
              ? "text-lg md:text-xl font-bold"
              : "text-base md:text-lg font-medium text-[#f3e8d2]/90"
          }`}
        >
          "{testimonial.content}"
        </p>
      </div>

      <div className="mt-8 flex items-center gap-4">
        <div
          className={`w-12 h-12 rounded-full flex items-center justify-center font-black ${
            featured
              ? "bg-[#083344] text-[#f3e8d2]"
              : "bg-[#f3e8d2]/10 border border-[#f3e8d2]/20 text-[#f3e8d2]"
          }`}
        >
          {testimonial.initial}
        </div>

        <div>
          <p
            className={`text-xs font-bold uppercase tracking-wider ${
              featured ? "text-[#083344]" : "text-white"
            }`}
          >
            {testimonial.name}
          </p>

          <p
            className={`text-[10px] uppercase tracking-widest ${
              featured ? "text-[#083344]/60" : "text-[#f3e8d2]/40"
            }`}
          >
            {testimonial.role}
          </p>
        </div>
      </div>
    </motion.article>
  );
}
