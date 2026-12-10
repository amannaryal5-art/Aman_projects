import type { Metadata } from "next";
import { Navbar } from "@/components/navbar";
import { HeroSection } from "@/components/hero-section";
import { AboutSection } from "@/components/about-section";
import { SkillsSection } from "@/components/skills-section";
import { ExperienceSection } from "@/components/experience-section";
import { ProjectsSection } from "@/components/projects-section";
import { ContactSection } from "@/components/contact-section";
import { Footer } from "@/components/footer";
import { SmoothScroll } from "@/components/cinematic/SmoothScroll";
import { GrainVignette } from "@/components/cinematic/GrainVignette";

export const metadata: Metadata = {
  title: "Aman Naryal | Full Stack Developer & Digital Marketing Manager",
  description:
    "Aman Naryal — Full Stack Developer & Digital Marketing Manager crafting scalable web products, brand strategy, and polished digital experiences.",
};

export default function HomePage() {
  return (
    <SmoothScroll>
      <GrainVignette />

      <Navbar />

      <main className="relative z-10 min-h-screen overflow-x-clip bg-ink text-cream">
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ExperienceSection />
        <ProjectsSection />
        <ContactSection />
      </main>

      <Footer />
    </SmoothScroll>
  );
}

