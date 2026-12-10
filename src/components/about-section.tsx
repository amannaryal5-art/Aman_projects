"use client";

import { motion } from "framer-motion";

export function AboutSection() {
  return (
    <section id="about" className="bg-cream text-ink py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="grid gap-10 md:grid-cols-12 md:gap-12 items-start"
        >
          <div className="md:col-span-5">
            <h2 className="font-serif text-5xl sm:text-6xl font-normal tracking-tight text-ink">
              My story
            </h2>
          </div>

          <div className="md:col-span-7 space-y-5 text-base sm:text-lg leading-relaxed text-ink/85">
            <p>
              I bridge full-stack software engineering with strategic digital
              marketing. Currently serving as Digital Marketing Manager at
              Chromato Scientific Pvt. Ltd., I lead brand presence, SEO, and
              multi-channel communications across both B2B pharmaceutical and
              agri-input markets.
            </p>
            <p>
              With an MCA degree and hands-on engineering experience in
              Next.js, TypeScript, Node.js, and FastAPI, I build products that
              are technically sound, visually timeless, and built to convert.
            </p>
          </div>
        </motion.div>

        <motion.blockquote
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mt-16 md:mt-20 border-t border-ink/15 pt-12 text-center font-serif italic text-2xl sm:text-3xl md:text-4xl text-ink/90"
        >
          &ldquo;Build with purpose, engineer with precision, deliver with
          personality.&rdquo;
        </motion.blockquote>
      </div>
    </section>
  );
}
