// Client-side type exports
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

// Import server functions
export { getAllPostsServer as getAllPosts, getPostBySlugServer as getPostBySlug, getPostSlugsSlugsServer as getPostsSlugs } from "./mdx-server";
