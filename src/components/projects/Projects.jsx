import React, { useMemo, useState } from "react";
import { profileData } from "../../data/data";
import ProjectsHeader from "./ProjectsHeader";
import ProjectFilters from "./ProjectFilters";
import ProjectsList from "./ProjectsList";

export default function Projects() {
  const [filter, setFilter] = useState("All");

  const categories = ["All", "React", "JavaScript", "Tailwind", "Node.js"];

  const filteredProjects = useMemo(() => {
    if (filter === "All") return profileData.projects;

    return profileData.projects.filter((project) =>
      project.tags.some((tag) => tag.toLowerCase() === filter.toLowerCase()),
    );
  }, [filter]);

  return (
    <section
      id="projects"
      className="py-16 sm:py-20 md:py-28 bg-[#083344] text-[#f3e8d2] border-y border-white/5"
    >
      <div className="max-w-7xl mx-auto px-3 sm:px-6">
        <ProjectsHeader />
        <ProjectFilters
          categories={categories}
          activeFilter={filter}
          onChange={setFilter}
        />
        <ProjectsList projects={filteredProjects} />
      </div>
    </section>
  );
}
