"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

const navLinks = [
  { label: "Story", href: "#about" },
  { label: "Capabilities", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Work", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-ink/90 backdrop-blur-md border-b border-cream/10 py-3.5"
          : "bg-transparent py-5"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 md:px-10">
        <Link
          href="#top"
          className="font-serif text-xl md:text-2xl tracking-tight text-cream hover:text-ochre transition-colors"
        >
          Aman Naryal
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-cream/75 hover:text-cream transition-colors"
            >
              {item.label}
            </a>
          ))}
          <a
            href="/resume"
            className="rounded-full bg-cream px-5 py-2 text-xs font-semibold tracking-wide text-ink hover:bg-ochre hover:text-ink transition-colors"
          >
            Resume
          </a>
        </nav>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden text-cream p-2"
          aria-label="Toggle navigation"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden bg-ink border-b border-cream/10 px-6 py-6 space-y-4">
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="block text-base font-medium text-cream/85 hover:text-cream"
            >
              {item.label}
            </a>
          ))}
          <a
            href="/resume"
            onClick={() => setMobileOpen(false)}
            className="inline-block rounded-full bg-cream px-5 py-2.5 text-sm font-semibold text-ink"
          >
            Resume
          </a>
        </div>
      )}
    </header>
  );
}
