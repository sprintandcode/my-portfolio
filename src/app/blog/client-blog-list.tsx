"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Calendar } from "lucide-react";
import type { Post } from "@/lib/mdx";

interface ClientBlogListProps {
  posts: Post[];
}

export default function ClientBlogList({ posts }: ClientBlogListProps) {
  const fadeUp = {
    hidden: { opacity: 0, y: 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  if (posts.length === 0) {
    return (
      <motion.div
        initial="hidden"
        animate="visible"
        variants={fadeUp}
        className="text-center py-16"
      >
        <p className="text-foreground/60">No posts yet. Check back soon!</p>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={fadeUp}
      className="space-y-8"
    >
      {posts.map((post, idx) => (
        <motion.div
          key={post.slug}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          transition={{ delay: idx * 0.05 }}
        >
          <Link
            href={`/blog/${post.slug}`}
            className="group block border border-border/60 rounded-lg p-6 sm:p-8 bg-card hover:bg-card/80 transition-colors"
          >
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-4">
              <h2 className="text-xl sm:text-2xl font-bold group-hover:text-accent transition-colors flex-1">
                {post.frontmatter.title}
              </h2>
              <ArrowRight
                size={20}
                className="flex-shrink-0 text-accent/0 group-hover:text-accent transition-all group-hover:translate-x-1"
              />
            </div>

            <p className="text-sm sm:text-base text-foreground/70 mb-4 line-clamp-2">
              {post.frontmatter.description}
            </p>

            <div className="flex flex-col sm:flex-row sm:items-center flex-wrap gap-4 text-sm">
              <div className="flex items-center gap-2 text-foreground/60">
                <Calendar size={16} className="flex-shrink-0" />
                <span>{new Date(post.frontmatter.date).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}</span>
              </div>

              {post.frontmatter.tags && (
                <div className="flex items-center flex-wrap gap-2">
                  {post.frontmatter.tags.slice(0, 3).map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-1 rounded-md bg-accent/10 text-accent text-xs"
                    >
                      {tag}
                    </span>
                  ))}
                  {post.frontmatter.tags.length > 3 && (
                    <span className="text-foreground/60 text-xs">
                      +{post.frontmatter.tags.length - 3}
                    </span>
                  )}
                </div>
              )}
            </div>
          </Link>
        </motion.div>
      ))}
    </motion.div>
  );
}
