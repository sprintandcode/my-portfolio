import { Metadata } from "next";
import { siteConfig } from "@/config/site";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import SkillsSection from "@/components/SkillsSection";
import ProjectsSection from "@/components/ProjectsSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import GitHubActivity from "@/components/GitHubActivity";
import ExperienceSection from "@/components/ExperienceSection";

export const metadata: Metadata = {
  title: siteConfig.personal.name,
  description: siteConfig.personal.description,
  openGraph: {
    title: siteConfig.personal.name,
    description: siteConfig.personal.description,
    type: "website",
    url: siteConfig.personal.url,
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.personal.name,
    description: siteConfig.personal.description,
  },
};

export default function Home() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <ExperienceSection />
      <SkillsSection />
      <ProjectsSection />
      <TestimonialsSection />
      <GitHubActivity />
    </>
  );
}
