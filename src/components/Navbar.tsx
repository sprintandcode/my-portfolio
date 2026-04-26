"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { siteConfig } from "@/config/site";
import { Sun, Moon, Terminal, Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { GithubIcon, LinkedInIcon, XIcon } from "@/app/contact/_page";

const socials = [
  { icon: GithubIcon, href: siteConfig.socials.github, label: "GitHub" },
  { icon: LinkedInIcon, href: siteConfig.socials.linkedin, label: "LinkedIn" },
  { icon: XIcon, href: siteConfig.socials.twitter, label: "X / Twitter" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [theme, setTheme] = useState("light");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Theme toggle (next-themes preferred, fallback to html class)
  useEffect(() => {
    if (typeof window !== "undefined") {
      setTheme(document.documentElement.classList.contains("dark") ? "dark" : "light");
    }
  }, []);
  const toggleTheme = () => {
    if (typeof window !== "undefined") {
      const html = document.documentElement;
      if (html.classList.contains("dark")) {
        html.classList.remove("dark");
        setTheme("light");
      } else {
        html.classList.add("dark");
        setTheme("dark");
      }
    }
  };

  return (
    <nav
      className={`fixed p-4 top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled ? "glass border-b border-border/60 shadow-sm" : "bg-transparent"
      }`}
      style={{backdropFilter: scrolled ? "blur(12px) saturate(180%)" : undefined}}
    >
      <div className="max-w-5xl mx-auto flex items-center justify-between px-4 h-14">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 font-mono text-lg font-semibold">
          <span className="hidden sm:inline">{siteConfig.personal.name}</span>
        </Link>
        {/* Nav links (center, desktop only) */}
        <div className="hidden md:flex gap-6 absolute left-1/2 -translate-x-1/2">
          {siteConfig.navLinks.map(link => (
            <Link
              key={link.href}
              href={link.href}
              className={`transition-colors font-medium px-2 py-1 rounded-md ${
                pathname === link.href ? "bg-accent/10 text-accent" : "hover:text-accent"
              }`}
            >
              {link.name}
            </Link>
          ))}
        </div>
        {/* Right side */}
        <div className="flex items-center gap-2">
          <div className="hidden bg-background sm:flex items-center gap-2">
            {socials.map((s) => (
              <a  
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                className="w-8 h-8 flex items-center justify-center rounded-xs border border-border bg-background hover:bg-muted/60 transition-colors shadow-sm"
              >
                <s.icon size={16} />
              </a>
            ))}
          </div>
          {/* Theme toggle */}
          <button
            aria-label="Toggle theme"
            onClick={toggleTheme}
            className="w-8 h-8 ml-1 p-2 rounded-xs border border-border bg-background hover:bg-muted/60 transition-colors"
          >
            {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
          </button>
          {/* Hamburger */}
          <button
            className="md:hidden ml-1 p-2 rounded-md hover:bg-muted/60 transition-colors"
            aria-label="Open menu"
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen(v => !v)}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="md:hidden bg-background border-b border-border/60 shadow-sm overflow-hidden"
          >
            <div className="flex flex-col gap-2 px-4 py-4">
              {siteConfig.navLinks.map(link => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`transition-colors font-medium px-2 py-2 rounded-md ${
                    pathname === link.href ? "bg-accent/10 text-accent" : "hover:text-accent"
                  }`}
                  onClick={() => setMobileOpen(false)}
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
