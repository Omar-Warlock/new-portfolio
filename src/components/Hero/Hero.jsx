import React from "react";
import HeroBackground from "./HeroBackground";
import HeroContent from "./HeroContent";
import HeroImage from "./HeroImage";
import { profileData } from "../../data/data";

export default function Hero() {
  return (
    <header className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden bg-[#083344]">
      <HeroBackground />

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 items-center gap-16 relative z-10">
        <HeroContent profile={profileData} />
        <HeroImage name={profileData.name} imageUrl={profileData.heroImage} />
      </div>
    </header>
  );
}
