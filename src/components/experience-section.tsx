"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { experienceEntries, type ExperienceEntry } from "@/lib/data";

type ExperienceTab = "work" | "education" | "certifications";

const tabs: { id: ExperienceTab; label: string }[] = [
  { id: "work", label: "Work Experience" },
  { id: "education", label: "Education" },
  { id: "certifications", label: "Certifications" },
];

function ExperienceList({ items }: { items: ExperienceEntry[] }) {
  return (
    <div className="divide-y divide-cream/10">
      {items.map((entry) => (
        <motion.div
          key={`${entry.company}-${entry.period}`}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="py-7 first:pt-0 last:pb-0 grid gap-4 md:grid-cols-12 md:gap-8 items-start"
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
              {entry.badge === "Certification" && (
                <span className="rounded-full bg-cream/10 border border-cream/20 px-3 py-0.5 text-xs font-medium text-cream/80">
                  Certification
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
  );
}

export function ExperienceSection() {
  const [activeTab, setActiveTab] = useState<ExperienceTab>("work");

  const workEntries = experienceEntries.filter(
    (entry) => entry.badge !== "Education" && entry.badge !== "Certification"
  );
  const educationEntries = experienceEntries.filter(
    (entry) => entry.badge === "Education"
  );
  const certificationEntries = experienceEntries.filter(
    (entry) => entry.badge === "Certification"
  );

  const activeItems =
    activeTab === "work"
      ? workEntries
      : activeTab === "education"
        ? educationEntries
        : certificationEntries;

  return (
    <section
      id="experience"
      className="bg-ink-soft text-cream py-20 md:py-28 border-t border-cream/10"
    >
      <div className="mx-auto max-w-6xl px-6 md:px-10 space-y-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6 }}
        >
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-ochre mb-3">
            Career &amp; Credentials
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl font-normal tracking-tight text-cream">
            Experience
          </h2>
        </motion.div>

        {/* Interactive Switcher Tabs */}
        <div
          role="tablist"
          aria-label="Switch experience category"
          className="flex flex-wrap items-center gap-3 border-b border-cream/15 pb-5"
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
                    ? "bg-cream text-ink"
                    : "border border-cream/25 text-cream/80 hover:border-cream hover:text-cream"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <ExperienceList items={activeItems} />
      </div>
    </section>
  );
}
