"use client";

import { motion } from "framer-motion";
import { projects, type Project } from "@/lib/data";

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
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: index * 0.06 }}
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
  const enterpriseProjects = projects.filter(
    (project) => project.category === "enterprise"
  );
  const fullstackProjects = projects.filter(
    (project) => project.category === "fullstack"
  );

  return (
    <section id="projects" className="bg-ochre text-ink py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6 md:px-10 space-y-16">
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

        {/* Enterprise & Client Platforms */}
        <div className="space-y-8">
          <div className="border-b border-ink/20 pb-3">
            <h3 className="font-serif text-2xl sm:text-3xl font-normal text-ink">
              Enterprise &amp; Client Platforms
            </h3>
          </div>
          <ProjectGrid items={enterpriseProjects} />
        </div>

        {/* Full-Stack & AI Products */}
        <div className="space-y-8">
          <div className="border-b border-ink/20 pb-3">
            <h3 className="font-serif text-2xl sm:text-3xl font-normal text-ink">
              Full-Stack &amp; AI Products
            </h3>
          </div>
          <ProjectGrid items={fullstackProjects} />
        </div>
      </div>
    </section>
  );
}
