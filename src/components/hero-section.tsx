"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export function HeroSection() {
  return (
    <section
      id="top"
      className="relative min-h-[92vh] flex items-center overflow-hidden bg-gradient-to-br from-[#2B1F16] via-[#1A130E] to-[#0B0908] pt-28 pb-20"
    >
      {/* Subtle vintage radial warmth */}
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          background:
            "radial-gradient(circle at 75% 30%, rgba(200, 131, 59, 0.22), transparent 55%), radial-gradient(circle at 20% 80%, rgba(247, 250, 212, 0.08), transparent 50%)",
        }}
      />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="max-w-3xl"
        >
          <p className="mb-5 font-mono text-xs uppercase tracking-[0.2em] text-ochre">
            Full Stack Developer &bull; Digital Marketing Manager
          </p>

          <h1 className="font-serif text-5xl sm:text-6xl md:text-7xl lg:text-[5.25rem] font-normal leading-[1.03] tracking-tight text-cream">
            Hi,
            <br />
            I&apos;m Aman Naryal.
          </h1>

          <p className="mt-6 max-w-xl text-base sm:text-lg leading-relaxed text-cream/80 font-sans">
            Crafting scalable web products, brand strategy, and digital
            experiences that work harder than your morning coffee.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href="#skills"
              className="inline-flex items-center gap-2 rounded-full bg-cream px-8 py-3.5 text-sm font-semibold text-ink transition-all hover:bg-ochre hover:text-ink"
            >
              Explore my work
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center rounded-full border border-cream/30 px-7 py-3.5 text-sm font-medium text-cream transition-all hover:border-cream hover:bg-cream/10"
            >
              Get in touch
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
