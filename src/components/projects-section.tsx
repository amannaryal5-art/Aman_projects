"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { projects, type Project } from "@/lib/data";

type ProjectTab = "all" | "enterprise" | "fullstack";

const tabs: { id: ProjectTab; label: string }[] = [
  { id: "all", label: "All Work" },
  { id: "enterprise", label: "Enterprise & Client" },
  { id: "fullstack", label: "Full-Stack & AI" },
];

function ProjectGrid({ items }: { items: Project[] }) {
  return (
    <div className="grid gap-10 sm:grid-cols-2">
      {items.map((project, index) => {
        const href = project.liveUrl || project.githubUrl || "#contact";
        const isExternal = Boolean(project.liveUrl || project.githubUrl);

        return (
          <motion.article
            key={project.title}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: index * 0.05 }}
            className="flex flex-col justify-between border-t border-ink/20 pt-6"
          >
            <div>
              <div className="flex items-center justify-between gap-3 mb-2">
                <span className="font-mono text-xs uppercase tracking-wider text-ink/70">
                  {project.badge}
                </span>
                <span className="font-mono text-xs text-ink/60">
                  {project.year}
                </span>
              </div>
              <h4 className="font-sans text-xl font-bold text-ink leading-snug">
                {project.title}
              </h4>
              <p className="mt-1 font-serif italic text-sm text-ink/75">
                {project.subtitle}
              </p>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-ink/85">
                {project.summary[0]}
              </p>
            </div>

            <div className="mt-7">
              <a
                href={href}
                target={isExternal ? "_blank" : undefined}
                rel={isExternal ? "noreferrer" : undefined}
                className="inline-flex items-center justify-center rounded-full bg-ink px-7 py-2.5 text-sm font-semibold text-cream transition-all hover:bg-ink-espresso"
              >
                View project
              </a>
            </div>
          </motion.article>
        );
      })}
    </div>
  );
}

export function ProjectsSection() {
  const [activeTab, setActiveTab] = useState<ProjectTab>("all");

  const filteredProjects =
    activeTab === "all"
      ? projects
      : projects.filter((project) => project.category === activeTab);

  return (
    <section id="projects" className="bg-ochre text-ink py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6 md:px-10 space-y-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl"
        >
          <h2 className="font-serif text-5xl sm:text-6xl font-normal tracking-tight text-ink">
            A few things I&apos;m proud of
          </h2>
          <p className="mt-4 text-base sm:text-lg text-ink/80">
            Selected web products, brand platforms, and engineering work built
            for real-world impact.
          </p>
        </motion.div>

        {/* Editorial Tabs */}
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="flex flex-wrap items-center gap-3 border-b border-ink/20 pb-5"
        >
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTab(tab.id)}
                className={`rounded-full px-6 py-2 text-sm font-semibold transition-all ${
                  isActive
                    ? "bg-ink text-cream"
                    : "border border-ink/25 text-ink/80 hover:border-ink hover:text-ink"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <ProjectGrid items={filteredProjects} />
      </div>
    </section>
  );
}
