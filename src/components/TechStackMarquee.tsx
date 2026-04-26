"use client";
import { siteConfig } from "@/config/site";
import { useState } from "react";

export default function TechStackMarquee() {
  const [isHovered, setIsHovered] = useState(false);
  const duplicatedStack = [...siteConfig.techStack, ...siteConfig.techStack];

  return (
    <section className="py-12 md:py-16 px-4 overflow-hidden">
      <div className="max-w-5xl mx-auto">              
        {/* Marquee container with gradient mask */}
        <div className="gradient-mask-edges">
          <div
            className={`flex gap-3 md:gap-4 ${
              isHovered ? "paused" : "animate-marquee"
            }`}
            style={{
              animationPlayState: isHovered ? "paused" : "running",
            }}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
          >
            {duplicatedStack.map((tech, idx) => (
              <div
                key={`${tech}-${idx}`}
                className="flex-shrink-0 px-3 md:px-4 py-1.5 md:py-2 rounded-full border border-border/60 text-muted text-xs md:text-sm font-medium whitespace-nowrap hover:bg-muted/40 hover:border-accent/40 transition-colors cursor-default"
              >
                <span className="inline-block w-1.5 h-1.5 rounded-full bg-accent mr-2" />
                {tech}
              </div>
            ))}
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes marquee {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }

        .animate-marquee {
          animation: marquee 28s linear infinite;
        }

        .paused {
          animation-play-state: paused !important;
        }
      `}</style>
    </section>
  );
}
