"use client";
import { siteConfig } from "@/config/site";
import { MapPin, GraduationCap } from "lucide-react";
import { motion } from "framer-motion";

export default function AboutSection() {
  const bioContent = `I'm a full stack developer with a curiosity for building things. \n
   I work mainly on the web with TypeScript and Python, and I'm curiosly drawn towards analytics and data. Currently I'm exploring into research and engineering with AI.\n
   I believe in continuous learning and staying at the forefront of web development trends. When I'm not coding, you'll find me exploring new technologies, reading books, or outdoors playing sports.
   `;

  return (
    <section
      id="about"
      className="py-16 md:py-24 px-4 max-w-5xl mx-auto scroll-mt-14"
    >
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true, margin: "-100px" }}
        className="grid md:grid-cols-2 gap-12"
      >
        {/* Left: About */}
        <div>
          <div className="flex items-center gap-2 mb-6">
            <h2 className="text-3xl md:text-2xl font-bold">About</h2>
          </div>
          <div className="space-y-4 text-foreground/85">
            {bioContent.split("\n\n").map((paragraph, i) => (
              <p key={i} className="text-base leading-relaxed">
                {paragraph.split(/(TypeScript|Next\.js|Python|Node\.js)/g).map(
                  (text, j) =>
                    ["TypeScript", "Next.js", "Python", "Node.js"].includes(text) ? (
                      <span key={j} className="font-semibold text-accent bg-accent/10 px-1 rounded">
                        {text}
                      </span>
                    ) : (
                      <span key={j}>{text}</span>
                    )
                )}
              </p>
            ))}
          </div>
        </div>

        {/* Right: Education */}
        <div>
          <div className="flex items-center gap-2 mb-6">
            <GraduationCap size={22} className="text-accent" />
            <h2 className="text-3xl md:text-2xl font-bold">Education</h2>
          </div>

          <div className="space-y-4">
            {siteConfig.education.map((edu, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                viewport={{ once: true, margin: "-50px" }}
                className="border border-border/60 rounded-lg bg-card p-4 shadow-sm"
              >
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 mb-1">
                  <h4 className="font-semibold text-foreground">{edu.degree}</h4>
                  <span className="text-xs font-mono text-foreground/50 flex-shrink-0">
                    {edu.period}
                  </span>
                </div>
                <div className="flex items-center gap-1.5 mb-2">
                  <MapPin size={12} className="text-accent flex-shrink-0" />
                  <p className="text-sm text-foreground/70">
                    {edu.institution} · {edu.location}
                  </p>
                </div>
                {edu.description && (
                  <p className="text-sm text-foreground/60">{edu.description}</p>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}