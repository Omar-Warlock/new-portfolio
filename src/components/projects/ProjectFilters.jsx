import React from "react";

export default function ProjectFilters({ categories, activeFilter, onChange }) {
  return (
    <div className="flex flex-wrap justify-center gap-3 pb-12 md:pb-16">
      {categories.map((category) => {
        const isActive = activeFilter === category;

        return (
          <button
            key={category}
            type="button"
            onClick={() => onChange(category)}
            className={`border border-[#f3e8d2]/30 px-5 py-2 rounded-full text-[10px] font-bold tracking-widest uppercase transition-all duration-300 ${
              isActive
                ? "bg-[#f3e8d2] text-[#083344]"
                : "text-[#f3e8d2] hover:border-[#f3e8d2]"
            }`}
          >
            {category}
          </button>
        );
      })}
    </div>
  );
}
