"use client";
import { siteConfig } from "@/config/site";
import { useState, useMemo } from "react";
import ProjectCard from "@/components/project-card";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function ProjectsPage() {
  const [activeTag, setActiveTag] = useState<string | null>(null);

  // Extract all unique tags from all projects
  const allTags = useMemo(() => {
    const tags = new Set<string>();
    siteConfig.projects.forEach((project) => {
      project.tags.forEach((tag) => tags.add(tag));
    });
    return Array.from(tags).sort();
  }, []);

  // Filter projects based on active tag
  const filteredProjects = useMemo(() => {
    if (!activeTag) {
      return siteConfig.projects;
    }
    return siteConfig.projects.filter((project) =>
      project.tags.includes(activeTag)
    );
  }, [activeTag]);

  const fadeUp = {
    hidden: { opacity: 0, y: 24 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.08, duration: 0.6 },
    }),
  };

  return (
    <main className="min-h-screen py-20 px-4 scroll-mt-14">
      <div className="max-w-5xl mx-auto">
        {/* Back link */}
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:text-accent/80 transition-colors mb-8"
        >
          <ArrowLeft size={16} />
          Back
        </Link>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-2">
            All <span className="text-accent">Projects</span>
          </h1>
          <p className="text-lg text-foreground/70">
            A collection of my work across web development, design, and more.
          </p>
        </motion.div>

        {/* Tag filter bar */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mb-12"
        >
          <div className="flex flex-wrap gap-2">
            {/* All button */}
            <button
              onClick={() => setActiveTag(null)}
              className={`px-3 py-1.5 rounded-full text-sm font-semibold transition-colors duration-150 ${
                activeTag === null
                  ? "bg-accent text-white shadow-sm"
                  : "border border-border/60 text-foreground hover:border-accent/40"
              }`}
            >
              All
            </button>

            {/* Tag buttons */}
            {allTags.map((tag) => (
              <button
                key={tag}
                onClick={() => setActiveTag(tag)}
                className={`px-3 py-1.5 rounded-full text-sm font-semibold transition-colors duration-150 ${
                  activeTag === tag
                    ? "bg-accent text-white shadow-sm"
                    : "border border-border/60 text-foreground hover:border-accent/40"
                }`}
              >
                {tag}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Projects grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => (
              <motion.div
                key={`${project.title}-${activeTag}`}
                initial="hidden"
                animate="visible"
                exit={{ opacity: 0, y: -20 }}
                variants={fadeUp}
                custom={idx}
                transition={{ duration: 0.5 }}
              >
                <ProjectCard
                  title={project.title}
                  description={project.description}
                  tags={project.tags}
                  github={project.github}
                  live={project.live}
                  thumbnail={project.thumbnail}
                />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Empty state */}
        {filteredProjects.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12"
          >
            <p className="text-lg text-foreground/60">
              No projects found with the tag "<span className="font-semibold">{activeTag}</span>".
            </p>
            <button
              onClick={() => setActiveTag(null)}
              className="mt-4 text-accent hover:text-accent/80 font-semibold text-sm"
            >
              Reset filters
            </button>
          </motion.div>
        )}
      </div>
    </main>
  );
}
