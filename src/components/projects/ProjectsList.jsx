import React from "react";
import { AnimatePresence } from "motion/react";
import ProjectCard from "./ProjectCard";

export default function ProjectsList({ projects }) {
  return (
    <AnimatePresence mode="popLayout">
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5 sm:gap-6 md:gap-8">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </AnimatePresence>
  );
}
