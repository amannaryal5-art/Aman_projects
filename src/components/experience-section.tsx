"use client";

import { motion } from "framer-motion";
import { experienceEntries } from "@/lib/data";

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="bg-ink-soft text-cream py-20 md:py-28 border-t border-cream/10"
    >
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6 }}
          className="mb-14"
        >
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-ochre mb-3">
            Career &amp; Education
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl font-normal tracking-tight text-cream">
            Experience
          </h2>
        </motion.div>

        <div className="divide-y divide-cream/10">
          {experienceEntries.map((entry) => (
            <motion.div
              key={`${entry.company}-${entry.period}`}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45 }}
              className="py-8 first:pt-0 last:pb-0 grid gap-4 md:grid-cols-12 md:gap-8 items-start"
            >
              <div className="md:col-span-4 space-y-1">
                <p className="font-mono text-xs uppercase tracking-wider text-ochre">
                  {entry.period}
                </p>
                <p className="text-sm text-cream/60">{entry.location}</p>
              </div>

              <div className="md:col-span-8 space-y-2.5">
                <div className="flex flex-wrap items-center gap-3">
                  <h3 className="font-sans text-xl font-bold text-cream">
                    {entry.role}
                  </h3>
                  {entry.current && (
                    <span className="rounded-full bg-ochre/20 border border-ochre/40 px-3 py-0.5 text-xs font-medium text-ochre">
                      Current
                    </span>
                  )}
                </div>
                <p className="font-serif italic text-base text-cream/80">
                  {entry.company}
                  {entry.outcome ? ` — ${entry.outcome}` : ""}
                </p>
                <p className="text-sm sm:text-base leading-relaxed text-cream/70">
                  {entry.detail}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
