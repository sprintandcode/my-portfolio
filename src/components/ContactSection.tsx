"use client";
import { siteConfig } from "@/config/site";
import { motion } from "framer-motion";
import { Mail, Briefcase } from "lucide-react";
import Link from "next/link";

export default function ContactSection() {
  return (
    <section
      id="contact"
      className="py-16 md:py-24 px-4 max-w-5xl mx-auto scroll-mt-14"
    >
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true, margin: "-100px" }}
        className="rounded-2xl border border-border/60 bg-card p-8 md:p-12 text-center shadow-sm"
      >
        {/* Label */}
        <span className="inline-block text-xs font-semibold text-accent uppercase tracking-widest mb-4">
          Contact
        </span>

        {/* Heading */}
        <h2 className="text-3xl md:text-5xl font-bold mb-4 text-foreground">
          Let's work together
        </h2>

        {/* Subtext */}
        <p className="text-lg text-foreground/70 mb-8 max-w-lg mx-auto">
          Have a project in mind or just want to chat? Feel free to reach out. I'd love to hear from you.
        </p>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          {/* Email button */}
          <a
            href={siteConfig.socials.email}
            className="inline-flex items-center border justify-center gap-2 px-6 py-3 rounded-lg bg-accent text-white font-semibold shadow hover:bg-accent/90 transition-colors"
          >
            <Mail size={18} />
            Send me an email
          </a>

          {/* LinkedIn button */}
          
        </div>
      </motion.div>
    </section>
  );
}
