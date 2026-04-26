"use client";
import Link from "next/link";
import Image from "next/image";
import { GitBranch, ExternalLink } from "lucide-react";
import { useState } from "react";

interface ProjectCardProps {
  title: string;
  description: string;
  tags: string[];
  github: string;
  live?: string;
  thumbnail?: string;
}

export default function ProjectCard({
  title,
  description,
  tags,
  github,
  live,
  thumbnail,
}: ProjectCardProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <div className="border border-border/60 rounded-lg bg-card overflow-hidden shadow-sm hover:border-accent/40 transition-colors duration-150 flex flex-col h-full">
      {/* Thumbnail area */}
      <div className="relative h-36 w-full bg-gradient-to-br from-accent/20 via-accent/10 to-muted/20 overflow-hidden">
        {thumbnail && !imgError ? (
          <Image
            src={thumbnail}
            alt={`${title} screenshot`}
            width={600}
            height={150}
            className="p-2 w-full h-full rounded-xs"
            onError={() => setImgError(true)}
          />
        ) : (
          <div className="flex items-center justify-center h-full text-muted-foreground/30 text-xs font-mono">
            {title}
          </div>
        )}
      </div>
      {/* Content */}
      <div className="flex flex-col flex-1 p-4 md:p-5">
        <h3 className="text-lg font-bold mb-2 text-foreground hover:text-accent transition-colors duration-150">
          {title}
        </h3>

        <p className="text-sm text-foreground/70 mb-4 line-clamp-3">
          {description}
        </p>

        <div className="flex flex-wrap gap-2 mb-4">
          {tags.map((tag) => (
            <span
              key={tag}
              className="px-2 py-1 text-xs rounded-full border border-border/50 text-foreground/80 bg-muted/30 hover:bg-muted/50 transition-colors whitespace-nowrap"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="flex items-center gap-3 mt-auto pt-4 border-t border-border/40">
          <Link
            href={github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-xs font-semibold text-accent hover:text-accent/80 transition-colors"
            aria-label="View source code on GitHub"
          >
            <GitBranch size={16} />
            Code
          </Link>

          {live && (
            <Link
              href={live}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-xs font-semibold text-accent hover:text-accent/80 transition-colors"
              aria-label="View live demo"
            >
              <ExternalLink size={16} />
              Live
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}