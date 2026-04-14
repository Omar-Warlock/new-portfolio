import React from "react";
import SkillItem from "./SkillItem";

export default function SkillsGrid({ skills }) {
  return (
    <div className="space-y-10 lg:pt-2">
      <h3 className="text-4xl md:text-5xl lg:text-6xl font-black uppercase tracking-tighter lg:text-right">
        Skills
      </h3>

      <div className="grid grid-cols-3 sm:grid-cols-3 gap-x-6 gap-y-10 md:gap-x-8 md:gap-y-12 justify-items-center">
        {skills.map((skill, index) => (
          <SkillItem key={skill.name} skill={skill} index={index} />
        ))}
      </div>
    </div>
  );
}
