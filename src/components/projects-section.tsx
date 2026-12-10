"use client";

import { motion } from "framer-motion";
import { projects } from "@/lib/data";

export function ProjectsSection() {
  return (
    <section id="projects" className="bg-ochre text-ink py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="mb-14 max-w-2xl"
        >
          <h2 className="font-serif text-5xl sm:text-6xl font-normal tracking-tight text-ink">
            A few things I&apos;m proud of
          </h2>
          <p className="mt-4 text-base sm:text-lg text-ink/80">
            Selected web products, brand platforms, and engineering work built
            for real-world impact.
          </p>
        </motion.div>

        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => {
            const href = project.liveUrl || "#contact";
            const isExternal = Boolean(project.liveUrl);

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
                  <h3 className="font-sans text-xl font-bold text-ink leading-snug">
                    {project.title}
                  </h3>
                  <p className="mt-3 text-sm sm:text-base leading-relaxed text-ink/80">
                    {project.summary}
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
      </div>
    </section>
  );
}
