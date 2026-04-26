"use client";
import { motion } from "framer-motion";

export default function BlogHeader() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="mb-12"
    >
      <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">Blog</h1>
      <p className="text-base sm:text-lg text-foreground/70">
        Thoughts on web development, design, and technology.
      </p>
    </motion.div>
  );
}
