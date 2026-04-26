import { Metadata } from "next";
import { siteConfig } from "@/config/site";
import ProjectsPage from "./_page";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Explore all of my web development projects, including portfolio sites, full-stack applications, and more.",
  openGraph: {
    title: "Projects",
    description:
      "Explore all of my web development projects, including portfolio sites, full-stack applications, and more.",
    type: "website",
    url: `${siteConfig.personal.url}/projects`,
  },
  twitter: {
    card: "summary_large_image",
    title: "Projects",
    description:
      "Explore all of my web development projects, including portfolio sites, full-stack applications, and more.",
  },
};

export default function Page() {
  return <ProjectsPage />;
}
