import React from "react";
import { motion } from "motion/react";

export default function ProjectCard({ project }) {
  const hasLiveUrl = project.liveUrl && project.liveUrl !== "#";
  const hasRepoUrl = project.repoUrl && project.repoUrl !== "#";

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.25 }}
      className="group w-full overflow-hidden rounded-[24px] border border-white/10 bg-white/5"
    >
      <div className="relative aspect-[16/10] overflow-hidden">
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
      </div>

      <div className="p-4 sm:p-5 md:p-6 space-y-4">
        <div className="space-y-3">
          <span className="inline-flex items-center rounded-full bg-[#f3e8d2] text-[#083344] px-3 py-1 text-[8px] sm:text-[9px] font-black uppercase tracking-[0.18em]">
            {project.category}
          </span>

          <h3 className="text-2xl sm:text-3xl font-black text-white leading-tight break-words">
            {project.title}
          </h3>

          <p className="text-sm sm:text-[15px] leading-7 text-[#f3e8d2]/75">
            {project.description}
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-white/10 px-3 py-1 text-[8px] sm:text-[9px] font-bold uppercase tracking-[0.14em] text-[#f3e8d2]"
            >
              {tag}
            </span>
          ))}
        </div>

        {(hasLiveUrl || hasRepoUrl) && (
          <div className="flex flex-col gap-2.5 pt-1 sm:flex-row sm:flex-wrap">
            {hasLiveUrl && (
              <a
                href={project.liveUrl}
                className="inline-flex w-full sm:w-auto items-center justify-center rounded-full bg-[#f3e8d2] text-[#083344] px-5 py-3 text-sm font-bold transition-all hover:bg-white active:scale-95"
              >
                Live Website
              </a>
            )}

            {hasRepoUrl && (
              <a
                href={project.repoUrl}
                className="inline-flex w-full sm:w-auto items-center justify-center rounded-full border border-[#f3e8d2]/30 text-[#f3e8d2] px-5 py-3 text-sm font-bold transition-all hover:border-[#f3e8d2] hover:bg-[#f3e8d2]/5"
              >
                Source Code
              </a>
            )}
          </div>
        )}
      </div>
    </motion.article>
  );
}
