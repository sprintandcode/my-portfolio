"use client";
import { siteConfig } from "@/config/site";
import { motion } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.7 },
  }),
};

export default function SkillsSection() {
  return (
    <section
      id="skills"
      className="py-16 md:py-24 px-4 max-w-5xl mx-auto scroll-mt-14"
    >
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true, margin: "-100px" }}
      >
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
          Skills & Expertise
        </h2>

        <div className="grid sm:grid-cols-2 gap-6 md:gap-8">
          {siteConfig.skills.map((skill, idx) => (
            <SkillCard key={skill.category} skill={skill} index={idx} />
          ))}
        </div>
      </motion.div>
    </section>
  );
}

function SkillCard({
  skill,
  index,
}: {
  skill: (typeof siteConfig.skills)[0];
  index: number;
}) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      variants={fadeUp}
      custom={index}
      viewport={{ once: true, margin: "-50px" }}
      className="border border-border/60 rounded-lg bg-card p-6 shadow-sm"
    >
      {/* Header: Category */}
      <h3 className="text-lg font-bold text-foreground mb-4">{skill.category}</h3>

      {/* Tag chips */}
      <div className="flex flex-wrap gap-2">
        {skill.items.map((item) => (
          <span
            key={item}
            className="px-2 py-1 text-xs md:text-sm rounded-full border border-border/50 text-foreground/80 bg-muted/30 hover:bg-muted/50 transition-colors whitespace-nowrap"
          >
            {item}
          </span>
        ))}
      </div>
    </motion.div>
  );
}