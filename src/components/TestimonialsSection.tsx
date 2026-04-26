"use client";
import { siteConfig } from "@/config/site";
import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import Link from "next/link";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.7 },
  }),
};

export default function TestimonialsSection() {
  const testimonials = siteConfig.testimonials.filter((t) => t.featured);

  if (testimonials.length === 0) return null;

  return (
    <section
      id="testimonials"
      className="py-16 md:py-24 px-4 max-w-5xl mx-auto scroll-mt-14"
    >
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true, margin: "-100px" }}
      >
        {/* Section header with divider */}
        <div className="mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-2">Testimonials</h2>
          <div className="w-12 h-1 bg-accent rounded-full" />
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 gap-6 md:gap-8">
          {siteConfig.testimonials.map((testimonial, idx) => (
            <motion.div
              key={testimonial.name}
              initial="hidden"
              whileInView="visible"
              variants={fadeUp}
              custom={idx}
              viewport={{ once: true, margin: "-50px" }}
              className="border border-border/60 rounded-lg bg-card p-6 md:p-7 shadow-sm flex flex-col h-full"
            >
              {/* Quoted text */}
              <p className="text-foreground/80 italic mb-6 flex-1">
                &ldquo;{testimonial.content}&rdquo;
              </p>

              {/* Divider */}
              <div className="w-full h-px bg-border/40 mb-6" />

              {/* Avatar + info */}
              <div className="flex items-center gap-3">
                {/* Avatar circle */}
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-accent to-accent/60 flex items-center justify-center flex-shrink-0 shadow-sm">
                  <span className="text-lg font-bold text-white">
                    {testimonial.name.charAt(0)}
                  </span>
                </div>

                {/* Name and role */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <h3 className="font-semibold text-foreground truncate">
                      {testimonial.name}
                    </h3>
                    {testimonial.link && (
                      <Link
                        href={testimonial.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-accent hover:text-accent/80 transition-colors flex-shrink-0"
                        aria-label={`Visit ${testimonial.name}'s website`}
                      >
                        <ExternalLink size={14} />
                      </Link>
                    )}
                  </div>
                  <p className="text-xs text-foreground/60 truncate">
                    {testimonial.role}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}