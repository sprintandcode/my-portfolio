"use client";
import { siteConfig } from "@/config/site";
import { motion } from "framer-motion";
import { Mail, Briefcase, ExternalLink, ArrowLeft } from "lucide-react";
import Link from "next/link";

export const GithubIcon = () => (
  <svg
    viewBox="0 0 24 24"
    width="24"
    height="24"
    fill="currentColor"
    aria-hidden="true"
  >
    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
  </svg>
);

export const LinkedInIcon = ({ size = 24, className }: { size?: number; className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    width={size}
    height={size}
    fill="currentColor"
    className={className}
    aria-hidden="true"
  >
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
);

export const XIcon = ({ size = 24, className }: { size?: number; className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    width={size}
    height={size}
    fill="currentColor"
    className={className}
    aria-hidden="true"
  >
    <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z" />
  </svg>
);

export default function ContactPage() {
  const contactChannels = [
    {
      title: "LinkedIn",
      description: "Connect with me on LinkedIn",
      icon: LinkedInIcon,
      href: siteConfig.socials.linkedin,
      buttonText: "Visit LinkedIn",
      external: true,
    },
    {
      title: "GitHub",
      description: "Check out my projects and contributions",
      icon: GithubIcon,
      href: siteConfig.socials.github,
      buttonText: "View GitHub",
      external: true,
    },
    {
      title: "X (Twitter)",
      description: "Checkout my profile on X",
      icon: XIcon,
      href: siteConfig.socials.twitter,
      buttonText: "Visit X",
      external: true,
    }
  ];

  const fadeUp = {
    hidden: { opacity: 0, y: 24 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.1, duration: 0.6 },
    }),
  };

  return (
    <>
      {/* Back Navigation */}
      <div className="py-4 px-4 max-w-5xl mx-auto">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm text-foreground/60 hover:text-foreground transition-colors"
        >
          <ArrowLeft size={16} />
          Back to Home
        </Link>
      </div>

      <section className="py-12 md:py-24 px-4 max-w-5xl mx-auto">
        <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true, margin: "-100px" }}
            className="text-center mb-12"
            >
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
                Let's work together
            </h1>
            <p className="text-lg text-foreground/70 max-w-2xl mx-auto mb-8">
                Have a project in mind or just want to chat? Feel free to reach out
                through any of these channels. I'd love to hear from you.
            </p>
            
            <a href={siteConfig.socials.email}
                className="inline-flex items-center justify-center gap-2 px-8 py-3 border rounded-lg bg-accent text-accent-foreground font-semibold hover:bg-accent/90 transition-colors shadow-sm"
            >
                <Mail size={18} />
                Get in touch
            </a>
            </motion.div>

        <h4 className="text-2xl md:text-2xl font-bold mb-4">
                Other ways to connect
        </h4>
        <div className="grid sm:grid-cols-3 gap-6 mb-12">
          {contactChannels.map((channel, idx) => {
            const Icon = channel.icon;
            return (
              <motion.a
                key={channel.title}
                custom={idx}
                initial="hidden"
                whileInView="visible"
                variants={fadeUp}
                viewport={{ once: true, margin: "-50px" }}
                href={channel.href}
                target={channel.external ? "_blank" : undefined}
                rel={channel.external ? "noopener noreferrer" : undefined}
                className="group rounded-lg border border-border/60 bg-card p-6 hover:border-accent hover:bg-accent/5 transition-all"
              >
                <div className="flex flex gap-4 align-items text-lg">
                    <Icon size={24} className="mb-4 text-accent" />
                    <h3 className="font-semibold mb-2 text-foreground group-hover:text-accent transition-colors">
                    {channel.title}
                    </h3>
                </div>
                <p className="text-sm text-foreground/60 mb-4">
                  {channel.description}
                </p>
                <div className="inline-flex items-center gap-2 text-sm text-accent font-medium group-hover:gap-3 transition-all">
                  {channel.buttonText}
                  <ExternalLink size={14} />
                </div>
              </motion.a>
            );
          })}
        </div>
      </section>
    </>
  );
}