import React from "react";
import { AnimatePresence } from "motion/react";
import ProjectCard from "./ProjectCard";

export default function ProjectsList({ projects }) {
  return (
    <div className="space-y-5 sm:space-y-6 md:space-y-8">
      <AnimatePresence mode="popLayout">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </AnimatePresence>
    </div>
  );
}
