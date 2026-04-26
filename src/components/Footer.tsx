"use client";
import { GithubIcon, LinkedInIcon, XIcon } from "@/app/contact/_page";
import { siteConfig } from "@/config/site";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <>
        {/* Bottom bar */}
        <div className="px-4 py-4 flex md:py-4 border-t pt-6 justify-evenly">
          <p className="text-xs text-foreground/90 flex items-center font-mono">
            © {currentYear} {siteConfig.personal.name}
          </p>
        </div>
    </>
  );
}