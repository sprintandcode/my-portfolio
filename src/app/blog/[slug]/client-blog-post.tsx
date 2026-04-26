"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowLeft, Calendar, Clock } from "lucide-react";
import type { Post } from "@/lib/mdx";
import { useEffect, useState } from "react";

interface ClientBlogPostProps {
  post: Post;
}

export default function ClientBlogPost({ post }: ClientBlogPostProps) {
  const [headings, setHeadings] = useState<Array<{ id: string; text: string; level: number }>>([]);

  useEffect(() => {
    // Extract headings from the content for TOC (if needed)
    // This is mainly for adding IDs to headings for anchor links
    const h2Elements = document.querySelectorAll("article h2, article h3");
    const extractedHeadings = Array.from(h2Elements).map((el) => ({
      id: el.id || el.textContent?.toLowerCase().replace(/\s+/g, "-") || "",
      text: el.textContent || "",
      level: parseInt(el.tagName.charAt(1)),
    }));

    // Add IDs to heading elements if they don't have them
    h2Elements.forEach((el) => {
      if (!el.id) {
        el.id = el.textContent?.toLowerCase().replace(/\s+/g, "-") || "";
      }
    });

    setHeadings(extractedHeadings);
  }, []);

  const fadeUp = {
    hidden: { opacity: 0, y: 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  // Estimate reading time (average 200 words per minute)
  const wordCount = post.content.split(/\s+/).length;
  const readingTime = Math.ceil(wordCount / 200);

  return (
    <div className="min-h-screen py-12 md:py-24 px-4 sm:px-6">
      <div className="max-w-3xl mx-auto">
        {/* Back button */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="mb-8"
        >
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-accent hover:text-accent/80 transition-colors text-sm sm:text-base"
          >
            <ArrowLeft size={18} />
            Back to Blog
          </Link>
        </motion.div>

        {/* Header */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="mb-12"
        >
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            {post.frontmatter.title}
          </h1>
          <p className="text-base sm:text-lg text-foreground/70 mb-6">
            {post.frontmatter.description}
          </p>

        {/* Metadata */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center flex-wrap gap-4 sm:gap-6 text-sm text-foreground/60 border-b border-border/60 pb-6">
            <div className="flex items-center gap-2">
              <Calendar size={16} className="flex-shrink-0" />
              <span>{new Date(post.frontmatter.date).toLocaleDateString("en-US", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock size={16} className="flex-shrink-0" />
              <span>{readingTime} min read</span>
            </div>
          </div>

          {/* Tags */}
          {post.frontmatter.tags && post.frontmatter.tags.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-6">
              {post.frontmatter.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 rounded-full bg-accent/10 text-accent text-sm"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
        </motion.div>

        {/* Content */}
        <motion.article
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="mt-12 prose prose-invert max-w-none dark:prose-invert [&_h2]:text-3xl [&_h2]:font-bold [&_h2]:mt-10 [&_h2]:mb-4 [&_h3]:text-2xl [&_h3]:font-bold [&_h3]:mt-8 [&_h3]:mb-3 [&_p]:text-base [&_p]:leading-7 [&_p]:mb-4 [&_p]:text-foreground/85 [&_ul]:list-disc [&_ul]:list-inside [&_ul]:mb-4 [&_ul]:space-y-2 [&_ol]:list-decimal [&_ol]:list-inside [&_ol]:mb-4 [&_ol]:space-y-2 [&_li]:text-foreground/85 [&_a]:text-accent [&_a:hover]:underline [&_blockquote]:border-l-4 [&_blockquote]:border-accent [&_blockquote]:pl-4 [&_blockquote]:italic [&_blockquote]:my-4 [&_blockquote]:text-foreground/75 [&_img]:rounded-lg [&_img]:border [&_img]:border-border/60 [&_img]:my-6 [&_img]:max-w-full [&_img]:h-auto [&_table]:w-full [&_table]:border-collapse [&_table]:my-6 [&_table]:border [&_table]:border-border/60 [&_thead]:bg-muted/40 [&_thead]:border-b [&_thead]:border-border/60 [&_tbody_tr]:border-b [&_tbody_tr]:border-border/60 [&_td]:px-4 [&_td]:py-2 [&_td]:text-foreground/80 [&_th]:px-4 [&_th]:py-2 [&_th]:text-left [&_th]:font-semibold [&_th]:text-foreground"
        >
          <div dangerouslySetInnerHTML={{ __html: post.content }} />
        </motion.article>

        {/* Footer divider */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="mt-16 pt-8 border-t border-border/60"
        >
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-accent hover:text-accent/80 transition-colors"
          >
            <ArrowLeft size={18} />
            Back to Blog
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
