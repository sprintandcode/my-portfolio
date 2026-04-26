import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";

import "./globals.css";
import { ThemeProvider } from "next-themes";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { siteConfig } from "@/config/site";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.personal.url),
  title: {
    default: siteConfig.personal.name,
    template: `%s | ${siteConfig.personal.name}`,
  },
  description: siteConfig.personal.description,
  keywords: [
    "Full Stack Developer",
    "Web Development",
    "React",
    "Next.js",
    "TypeScript",
    "Node.js",
    "JavaScript",
    "Tailwind CSS",
    "Software Engineer",
    "Portfolio",
  ],
  authors: [
    {
      name: siteConfig.personal.name,
      url: siteConfig.personal.url,
    },
  ],
  creator: siteConfig.personal.name,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteConfig.personal.url,
    title: siteConfig.personal.name,
    description: siteConfig.personal.description,
    siteName: siteConfig.personal.name,
    images: [
      {
        url: `${siteConfig.personal.url}/og-image.png`,
        width: 1200,
        height: 630,
        alt: siteConfig.personal.name,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.personal.name,
    description: siteConfig.personal.description,
    creator: "@ujjwal_dhakal",
    images: [`${siteConfig.personal.url}/og-image.png`],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || undefined,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          <Navbar />
          <main className="flex-1 pt-14">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
