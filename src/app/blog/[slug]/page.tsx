import type { Metadata } from "next";
import { getPostBySlug, getAllPosts } from "@/lib/mdx";
import { notFound } from "next/navigation";
import { siteConfig } from "@/config/site";
import ClientBlogPost from "./client-blog-post";

export async function generateStaticParams() {
  const posts = await getAllPosts();
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const post = await getPostBySlug(params.slug);

  if (!post) {
    return {
      title: "Post Not Found",
    };
  }

  const title = post.frontmatter.title;
  const description = post.frontmatter.description;
  const url = `${siteConfig.personal.url}/blog/${post.slug}`;

  return {
    title,
    description,
    authors: [{ name: siteConfig.personal.name }],
    alternates: {
      canonical: url,
    },
    openGraph: {
      title,
      description,
      url,
      type: "article",
      publishedTime: post.frontmatter.date,
      authors: [siteConfig.personal.name],
      locale: "en_US",
      siteName: siteConfig.personal.name,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      creator: "@ujjwal_dhakal",
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: { slug: string };
}) {
  const post = await getPostBySlug(params.slug);

  if (!post) {
    notFound();
  }

  return <ClientBlogPost post={post} />;
}
