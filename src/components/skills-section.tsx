"use client";

import { motion } from "framer-motion";

const capabilities = [
  {
    title: "Full-Stack Web Engineering",
    description:
      "Architecting fast, scalable web applications with Next.js, React, TypeScript, Node.js, and FastAPI — engineered for reliability and clean user experience.",
  },
  {
    title: "Digital Marketing & Brand Strategy",
    description:
      "Leading multi-channel social media, SEO, and B2B brand communications that turn technical products into memorable market leaders.",
  },
  {
    title: "UI/UX & Editorial Web Design",
    description:
      "Designing modern, conversion-focused interfaces with strong typographic hierarchy, responsive layouts, and thoughtful motion.",
  },
];

export function SkillsSection() {
  return (
    <section id="skills" className="bg-ink text-cream py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="grid gap-12 md:grid-cols-12 items-start"
        >
          <div className="md:col-span-5">
            <h2 className="font-serif text-5xl sm:text-6xl font-normal leading-[1.05] tracking-tight text-cream">
              What I can
              <br />
              do for you
            </h2>
          </div>

          <div className="md:col-span-7 space-y-10">
            {capabilities.map((item) => (
              <div key={item.title} className="space-y-2">
                <h3 className="font-sans text-lg sm:text-xl font-bold text-cream">
                  {item.title}
                </h3>
                <p className="text-sm sm:text-base leading-relaxed text-cream/75 max-w-xl">
                  {item.description}
                </p>
              </div>
            ))}

            <div className="pt-2">
              <a
                href="#contact"
                className="inline-flex items-center justify-center rounded-full bg-cream px-8 py-3.5 text-sm font-semibold text-ink transition-all hover:bg-ochre hover:text-ink"
              >
                Get in touch
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
