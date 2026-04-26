import type { NextConfig } from "next";
import createMDX from "@next/mdx";

const withMDX = createMDX({
  extension: /\.mdx?$/,
  options: {
    jsx: true,
    // Use `remark` plugins for markdown processing
    remarkPlugins: [
      // Add remark-gfm for GitHub-flavored markdown (tables, strikethrough, etc.)
      ["remark-gfm"],
    ],
  },
});

const nextConfig: NextConfig = {
  pageExtensions: ["js", "jsx", "md", "mdx", "ts", "tsx"],
  
};

export default withMDX(nextConfig);
