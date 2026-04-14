import React from "react";

export default function Footer() {
  return (
    <footer className="bg-[#083344] py-20 text-[#f3e8d2] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 flex flex-col items-center gap-12">
        <div className="text-4xl font-black tracking-tighter">
          O<span className="text-white">—</span>W
        </div>

        <div className="flex gap-10"></div>

        <div className="text-center">
          <p className="text-[10px] uppercase tracking-[0.4em] font-bold opacity-30">
            Designed & Architected by Omar Mahmoud
          </p>
          <p className="text-[10px] uppercase tracking-[0.4em] font-bold opacity-20 mt-2">
            Copyright © 2025 • All Rights Reserved
          </p>
        </div>
      </div>
    </footer>
  );
}
