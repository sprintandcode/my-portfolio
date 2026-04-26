"use client";
import { siteConfig } from "@/config/site";
import { motion } from "framer-motion";
import { Briefcase, MapPin } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.6 },
  }),
};

export default function ExperienceSection() {
  return (
    <section
      id="experience"
      className="py-16 md:py-24 px-4 max-w-5xl mx-auto scroll-mt-14"
    >
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true, margin: "-100px" }}
      >
        <div className="flex items-center gap-2 mb-12">
          <Briefcase size={22} className="text-accent" />
          <h2 className="text-3xl md:text-4xl font-bold">Experience</h2>
        </div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-0 top-2 bottom-2 w-px bg-border/60 ml-[7px] hidden sm:block" />

          <div className="space-y-8">
            {siteConfig.experience.map((exp, idx) => (
              <motion.div
                key={idx}
                initial="hidden"
                whileInView="visible"
                variants={fadeUp}
                custom={idx}
                viewport={{ once: true, margin: "-50px" }}
                className="sm:pl-8 relative"
              >
                {/* Timeline dot */}

                <div className="border border-border/60 rounded-lg bg-card p-5 shadow-sm">
                  {/* Top row */}
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 mb-3">
                    <div>
                      <h3 className="font-bold text-foreground text-base">
                        {exp.role}
                      </h3>
                      <p className="text-sm text-accent font-medium">
                        {exp.company}
                      </p>
                    </div>
                    <div className="flex items-center gap-4 sm:items-end gap-1">
                      <span className="text-xs text-foreground/80 font-mono text-foreground/50">
                        {exp.period}
                      </span>
                      {/* <span className="text-xs px-2 py-0.5 rounded-full border border-accent/40 text-accent bg-accent/10 w-fit">
                        {exp.type}
                      </span> */}
                    </div>
                  </div>

                  {/* Location */}
                  <div className="flex items-center gap-1.5 mb-3">
                    <MapPin size={12} className="text-accent flex-shrink-0" />
                    <p className="text-xs text-foreground/60">{exp.location}</p>
                  </div>

                  {/* Description */}
                    <div className="pl-2 mb-4">
                    <ul className="space-y-1.5">
                        {exp.description.map((line, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm text-foreground/70">
                            <span className="text-accent leading-5 flex-shrink-0">~</span>
                            {line}
                        </li>
                        ))}
                    </ul>
                    </div>

                  {/* Stack tags */}
                  <div className="flex flex-wrap gap-2">
                    {exp.stack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-1 text-xs rounded-full border border-border/50 text-foreground/80 bg-muted/30 hover:bg-muted/50 transition-colors"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}