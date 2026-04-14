import React from "react";
import { ArrowRight } from "lucide-react";

export default function HeroCTA({ href }) {
  return (
    <div className="pt-4">
      <a
        href={href}
        className="group relative inline-flex items-center gap-2 bg-[#f3e8d2] text-[#083344] px-10 py-4 rounded-full font-bold overflow-hidden transition-all hover:scale-105 active:scale-95 shadow-xl"
      >
        <span className="relative z-10">View Resume</span>
        <ArrowRight className="w-5 h-5 relative z-10 group-hover:translate-x-1 transition-transform" />
      </a>
    </div>
  );
}
