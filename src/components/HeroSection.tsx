"use client";
import { siteConfig } from "@/config/site";
import { Code, Briefcase, MessageCircle, Mail } from "lucide-react";
import { motion } from "framer-motion";
import { GithubIcon, LinkedInIcon, XIcon } from "@/app/contact/_page";
import TechStackMarquee from "./TechStackMarquee";

const socials = [
  {
    icon: GithubIcon,
    href: siteConfig.socials.github,
    label: "GitHub",
  },
  {
    icon: LinkedInIcon,
    href: siteConfig.socials.linkedin,
    label: "LinkedIn",
  },
  {
    icon: XIcon,
    href: siteConfig.socials.twitter,
    label: "Twitter",
  },
  {
    icon: Mail,
    href: siteConfig.socials.email,
    label: "Email",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.7 },
  }),
};

export default function HeroSection() {
  return (
    <section
      className="relative flex flex-col items-center justify-center min-h-[90vh] py-16 px-4 dot-bg overflow-hidden"
      style={{ minHeight: "100dvh" }}
      id="hero"
    >
      {/* Animated badge */}
      <motion.div
        initial="hidden"
        animate="visible"
        variants={fadeUp}
        custom={0}
        className="mb-4"
      >
        {siteConfig.personal.availableForWork && (
          <span className="inline-flex items-center px-3 py-1 text-xs font-semibold rounded-full bg-accent/20 text-accent border border-accent/40 animate-pulse shadow-sm">
            <span className="w-2 h-2 rounded-full bg-accent mr-2 animate-ping" />
            Open to work
          </span>
        )}
      </motion.div>
      {/* Heading */}
      <motion.h1
        initial="hidden"
        animate="visible"
        variants={fadeUp}
        custom={1}
        className="text-4xl sm:text-5xl md:text-6xl font-bold text-center mb-2"
      >
        Hi, I'm <span className="text-accent">{siteConfig.personal.name}</span>
        <br />
        <span className="block text-lg md:text-2xl font-mono text-muted mt-2">
          {siteConfig.personal.title}
        </span>
      </motion.h1>
      {/* Description */}
      <motion.p
        initial="hidden"
        animate="visible"
        variants={fadeUp}
        custom={2}
        className="max-w-xl text-center text-base md:text-lg text-foreground/80 mb-6"
      >
        {siteConfig.personal.description}
      </motion.p>
      {/* CTA Buttons */}
      <motion.div
        initial="hidden"
        animate="visible"
        variants={fadeUp}
        custom={3}
        className="flex gap-4 mb-6 flex-wrap justify-center"
      >
      </motion.div>
      <TechStackMarquee />
      {/* Dot grid overlay for subtlety */}
      <div className="absolute inset-0 pointer-events-none opacity-20 dot-bg" />
    </section>
  );
}
