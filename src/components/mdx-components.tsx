import Link from "next/link";
import { ReactNode, createElement } from "react";

interface CodeProps {
  children?: ReactNode;
  className?: string;
}

interface HeadingProps {
  children: ReactNode;
  level: number;
}

// Helper to generate heading IDs
const generateHeadingId = (text: string): string => {
  return text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/&/g, "and")
    .replace(/[\s\W-]+/g, "-")
    .replace(/^-+|-+$/g, "");
};

// Helper to extract text from children
const extractText = (children: ReactNode): string => {
  if (typeof children === "string") return children;
  if (Array.isArray(children)) {
    return children.map(extractText).join("");
  }
  if (children && typeof children === "object" && "props" in children) {
    return extractText((children as any).props.children);
  }
  return "";
};

const HeadingWithAnchor = ({
  children,
  level,
  className,
}: HeadingProps & { className: string }) => {
  const text = extractText(children);
  const id = generateHeadingId(text);
  const tagName = `h${level}` as "h1" | "h2" | "h3" | "h4" | "h5" | "h6";

  return createElement(
    tagName,
    { className, id },
    createElement(
      "a",
      {
        href: `#${id}`,
        className:
          "group relative inline-flex items-center gap-2 cursor-pointer hover:text-accent transition-colors",
      },
      children,
      createElement(
        "span",
        {
          className:
            "opacity-0 group-hover:opacity-100 transition-opacity text-accent text-sm",
        },
        " #"
      )
    )
  );
};

const mdxComponents = {
  h1: ({ children }: { children: ReactNode }) => (
    <HeadingWithAnchor
      level={1}
      className="text-4xl font-bold mt-8 mb-4 text-foreground"
    >
      {children}
    </HeadingWithAnchor>
  ),
  h2: ({ children }: { children: ReactNode }) => (
    <HeadingWithAnchor
      level={2}
      className="text-3xl font-bold mt-7 mb-3 text-foreground"
    >
      {children}
    </HeadingWithAnchor>
  ),
  h3: ({ children }: { children: ReactNode }) => (
    <HeadingWithAnchor
      level={3}
      className="text-2xl font-bold mt-6 mb-2 text-foreground"
    >
      {children}
    </HeadingWithAnchor>
  ),
  h4: ({ children }: { children: ReactNode }) => (
    <HeadingWithAnchor
      level={4}
      className="text-xl font-bold mt-5 mb-2 text-foreground"
    >
      {children}
    </HeadingWithAnchor>
  ),
  p: ({ children }: { children: ReactNode }) => (
    <p className="text-base leading-7 mb-4 text-foreground/85">{children}</p>
  ),
  ul: ({ children }: { children: ReactNode }) => (
    <ul className="list-disc list-inside mb-4 text-foreground/85 space-y-2">
      {children}
    </ul>
  ),
  ol: ({ children }: { children: ReactNode }) => (
    <ol className="list-decimal list-inside mb-4 text-foreground/85 space-y-2">
      {children}
    </ol>
  ),
  li: ({ children }: { children: ReactNode }) => <li>{children}</li>,
  blockquote: ({ children }: { children: ReactNode }) => (
    <blockquote className="border-l-4 border-accent pl-4 italic my-4 text-foreground/75">
      {children}
    </blockquote>
  ),
  code: ({ children, className }: CodeProps) => {
    const isCodeBlock = className?.startsWith("language-");
    const language = isCodeBlock ? className?.replace("language-", "") : null;

    if (isCodeBlock) {
      // Code block with language
      return (
        <div className="relative my-6 rounded-lg border border-border/60 overflow-hidden bg-muted/40">
          {language && (
            <div className="absolute top-2 right-2 text-xs font-mono text-foreground/50 bg-muted/80 px-2 py-1 rounded">
              {language}
            </div>
          )}
          <code className={`${className} block p-4 overflow-x-auto`}>
            {children}
          </code>
        </div>
      );
    }

    // Inline code
    return (
      <code className="bg-muted/60 text-accent px-1.5 py-0.5 rounded text-sm font-mono">
        {children}
      </code>
    );
  },
  pre: ({ children }: { children: ReactNode }) => (
    <pre className="font-mono text-sm leading-relaxed">{children}</pre>
  ),
  a: ({ href, children }: { href?: string; children: ReactNode }) => (
    <Link
      href={href || "#"}
      className="text-accent hover:text-accent/80 hover:underline transition-colors"
    >
      {children}
    </Link>
  ),
  img: ({ src, alt }: { src?: string; alt?: string }) => (
    <img
      src={src}
      alt={alt}
      className="rounded-lg border border-border/60 my-6 max-w-full h-auto"
    />
  ),
  table: ({ children }: { children: ReactNode }) => (
    <div className="overflow-x-auto my-6">
      <table className="w-full border-collapse border border-border/60">
        {children}
      </table>
    </div>
  ),
  thead: ({ children }: { children: ReactNode }) => (
    <thead className="bg-muted/40 border-b border-border/60">
      {children}
    </thead>
  ),
  tbody: ({ children }: { children: ReactNode }) => <tbody>{children}</tbody>,
  tr: ({ children }: { children: ReactNode }) => (
    <tr className="border-b border-border/60">{children}</tr>
  ),
  td: ({ children }: { children: ReactNode }) => (
    <td className="px-4 py-2 text-foreground/80">{children}</td>
  ),
  th: ({ children }: { children: ReactNode }) => (
    <th className="px-4 py-2 text-left font-semibold text-foreground">{children}</th>
  ),
};

export default mdxComponents;
