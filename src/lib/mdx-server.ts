"use server";
import fs from "fs";
import path from "path";
import matter from "gray-matter";

export interface Post {
  slug: string;
  frontmatter: {
    title: string;
    date: string;
    description: string;
    tags: string[];
    published: boolean;
  };
  content: string;
}

const contentDir = path.join(process.cwd(), "src/content/blog");

export async function getAllPostsServer(): Promise<Post[]> {
  if (!fs.existsSync(contentDir)) {
    return [];
  }

  const files = fs.readdirSync(contentDir).filter((file) => file.endsWith(".mdx"));

  const posts = files
    .map((file) => {
      const slug = file.replace(/\.mdx$/, "");
      const filePath = path.join(contentDir, file);
      const content = fs.readFileSync(filePath, "utf-8");
      const { data, content: body } = matter(content);

      return {
        slug,
        frontmatter: {
          title: data.title || "Untitled",
          date: data.date || new Date().toISOString(),
          description: data.description || "",
          tags: data.tags || [],
          published: data.published ?? true,
        },
        content: body,
      };
    })
    .filter((post) => post.frontmatter.published);

  return posts.sort((a, b) => {
    return new Date(b.frontmatter.date).getTime() - new Date(a.frontmatter.date).getTime();
  });
}

export async function getPostBySlugServer(slug: string): Promise<Post | null> {
  const filePath = path.join(contentDir, `${slug}.mdx`);

  if (!fs.existsSync(filePath)) {
    return null;
  }

  const content = fs.readFileSync(filePath, "utf-8");
  const { data, content: body } = matter(content);

  if (!data.published) {
    return null;
  }

  return {
    slug,
    frontmatter: {
      title: data.title || "Untitled",
      date: data.date || new Date().toISOString(),
      description: data.description || "",
      tags: data.tags || [],
      published: data.published ?? true,
    },
    content: body,
  };
}

export async function getPostSlugsSlugsServer(): Promise<string[]> {
  const posts = await getAllPostsServer();
  return posts.map((post) => post.slug);
}
