import React from "react";
import AboutContent from "./AboutContent";
import SkillsGrid from "./SkillsGrid";
import { profileData } from "../../data/data";

export default function About() {
  return (
    <section id="about" className="bg-[#f3e8d2] text-[#083344] py-24 md:py-28">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-16 items-start">
        <AboutContent about={profileData.about} />
        <SkillsGrid skills={profileData.skills} />
      </div>
    </section>
  );
}
