import React from "react";

export default function ProjectsHeader() {
  return (
    <div className="text-center mb-12 md:mb-16 space-y-5">
      <h2 className="text-4xl md:text-5xl lg:text-6xl font-black uppercase tracking-tighter">
        Personal Projects
      </h2>

      <p className="max-w-3xl mx-auto text-lg md:text-xl opacity-70 leading-relaxed">
        A selection of my architectural experiments and full-scale web
        applications, ranging from optimized landing pages to complex React
        interfaces.
      </p>
    </div>
  );
}
