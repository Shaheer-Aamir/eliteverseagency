"use client";

import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import { projects, projectsSection } from "@/data/content";
import MaskReveal from "@/components/ui/MaskReveal";
import ProjectCard from "@/components/ui/ProjectCard";
import ProjectModal from "@/components/ui/ProjectModal";

export default function Projects() {
  const [active, setActive] = useState<number | null>(null);

  return (
    <section id="work" className="bg-ink text-paper">
      <div className="mx-auto max-w-[1600px] px-5 py-24 md:px-16 md:py-36">
        <div className="grid gap-8 md:grid-cols-12 md:items-end">
          <MaskReveal className="md:col-span-8">
            <h2 className="font-display text-[clamp(3.5rem,9.5vw,9.5rem)] uppercase leading-[0.9] text-accent">
              {projectsSection.heading}
            </h2>
          </MaskReveal>
          <p className="max-w-[36ch] text-lg leading-relaxed text-paper/70 md:col-span-4 md:justify-self-end">
            {projectsSection.intro}
          </p>
        </div>

        <div className="mt-16 grid gap-5 md:mt-24 md:grid-cols-2 md:gap-6">
          {projects.map((project, i) => (
            <ProjectCard
              key={project.slug}
              project={project}
              onOpen={() => setActive(i)}
            />
          ))}
        </div>
      </div>

      <AnimatePresence>
        {active !== null && (
          <ProjectModal
            key={projects[active].slug}
            project={projects[active]}
            onClose={() => setActive(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
