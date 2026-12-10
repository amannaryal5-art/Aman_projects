"use client";

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";

export function ContactSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle"
  );

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message }),
      });

      if (!res.ok) throw new Error("Failed to send");
      setStatus("sent");
      setName("");
      setEmail("");
      setMessage("");
    } catch {
      setStatus("error");
    }
  }

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-gradient-to-br from-[#231912] via-[#17110C] to-[#0B0908] py-20 md:py-28"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-35"
        style={{
          background:
            "radial-gradient(circle at 20% 40%, rgba(200, 131, 59, 0.2), transparent 55%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-6xl px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="grid gap-12 md:grid-cols-12 items-center"
        >
          <div className="md:col-span-6 space-y-5">
            <h2 className="font-serif text-5xl sm:text-6xl font-normal leading-[1.05] tracking-tight text-cream">
              Let&apos;s create
              <br />
              something
              <br />
              worth building
            </h2>
            <p className="max-w-md text-base sm:text-lg leading-relaxed text-cream/80">
              Looking for a developer or digital marketing strategist? Drop me a
              message and let&apos;s talk.
            </p>
          </div>

          <div className="md:col-span-6">
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl bg-cream p-6 sm:p-8 text-ink shadow-2xl space-y-5"
            >
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-sm font-medium text-ink/85 mb-1.5"
                >
                  Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full rounded-lg border border-ink/25 bg-cream-soft/60 px-4 py-2.5 text-sm text-ink placeholder:text-ink/40 focus:border-ochre focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-sm font-medium text-ink/85 mb-1.5"
                >
                  Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-lg border border-ink/25 bg-cream-soft/60 px-4 py-2.5 text-sm text-ink placeholder:text-ink/40 focus:border-ochre focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-sm font-medium text-ink/85 mb-1.5"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full rounded-lg border border-ink/25 bg-cream-soft/60 px-4 py-2.5 text-sm text-ink placeholder:text-ink/40 focus:border-ochre focus:outline-none resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={status === "sending"}
                className="w-full rounded-full bg-ochre py-3 text-sm font-semibold text-ink transition-all hover:bg-ochre-hover disabled:opacity-60"
              >
                {status === "sending" ? "Sending..." : "Send"}
              </button>

              {status === "sent" && (
                <p className="text-center text-xs font-medium text-ink/80">
                  Message sent successfully. I&apos;ll get back to you soon.
                </p>
              )}
              {status === "error" && (
                <p className="text-center text-xs font-medium text-red-700">
                  Something went wrong. Please email me directly.
                </p>
              )}
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
