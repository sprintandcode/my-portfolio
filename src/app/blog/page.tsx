import type { Metadata } from "next";
import type { Post } from "@/lib/mdx";
import { getAllPosts } from "@/lib/mdx";
import { siteConfig } from "@/config/site";
import ClientBlogList from "./client-blog-list";
import BlogHeader from "./blog-header";

export const metadata: Metadata = {
  title: "Blog",
  description: "Articles and insights about web development, design, and technology",
  openGraph: {
    title: "Blog",
    description: "Articles and insights about web development, design, and technology",
    url: `${siteConfig.personal.url}/blog`,
    type: "website",
    locale: "en_US",
    siteName: siteConfig.personal.name,
  },
  twitter: {
    card: "summary_large_image",
    title: "Blog",
    description: "Articles and insights about web development, design, and technology",
    creator: "@ujjwal_dhakal",
  },
  alternates: {
    canonical: `${siteConfig.personal.url}/blog`,
  },
};

export default async function BlogPage() {
  const posts = await getAllPosts();

  return (
    <div className="py-12 md:py-24 px-4 sm:px-6 max-w-4xl mx-auto">
      <BlogHeader />
      <ClientBlogList posts={posts} />
    </div>
  );
}
