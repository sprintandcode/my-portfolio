import { Metadata } from "next";
import { siteConfig } from "@/config/site";
import ContactPage from "./_page";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with me. Have a project in mind or just want to chat? Feel free to reach out via email or LinkedIn.",
  openGraph: {
    title: "Contact",
    description:
      "Get in touch with me. Have a project in mind or just want to chat? Feel free to reach out via email or LinkedIn.",
    type: "website",
    url: `${siteConfig.personal.url}/contact`,
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact",
    description:
      "Get in touch with me. Have a project in mind or just want to chat? Feel free to reach out via email or LinkedIn.",
  },
  alternates: {
    canonical: `${siteConfig.personal.url}/contact`,
  },
};

export default function Page() {
  return <ContactPage />;
}
