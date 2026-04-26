"use client";
import { siteConfig } from "@/config/site";
import { motion } from "framer-motion";
import ProjectCard from "./project-card";
import Link from "next/link";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.7 },
  }),
};

export default function ProjectsSection() {
  const featuredProjects = siteConfig.projects.filter((p) => p.featured);

  return (
    <section
      id="projects"
      className="py-16 md:py-24 px-4 max-w-5xl mx-auto scroll-mt-14"
    >
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true, margin: "-100px" }}
      >
        {/* Header */}
        <div className="flex items-center justify-between mb-12">
          <h2 className="text-3xl md:text-4xl font-bold">Featured Projects</h2>
          <Link
            href="/projects"
            className="text-sm font-semibold text-accent hover:text-accent/80 transition-colors flex items-center gap-1"
          >
            View all <span className="text-lg">→</span>
          </Link>
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {featuredProjects.map((project, idx) => (
            <motion.div
              key={project.title}
              initial="hidden"
              whileInView="visible"
              variants={fadeUp}
              custom={idx}
              viewport={{ once: true, margin: "-50px" }}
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
        </div>

        {/* Empty state */}
        {featuredProjects.length === 0 && (
          <div className="text-center py-12">
            <p className="text-foreground/60">
              No featured projects yet. Check back soon!
            </p>
          </div>
        )}
      </motion.div>
    </section>
  );
}
