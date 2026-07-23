import { Fragment } from "react";

/**
 * Minimal, dependency-free markdown renderer for trusted CMS content
 * (headings, paragraphs, bullet/numbered lists, bold, italics).
 * Content is authored by the site owner in the admin panel — this never
 * renders raw HTML, so untrusted markup cannot be injected.
 */

function renderInline(text: string, key: number) {
  // **bold** and *italic*
  const parts = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g);
  return (
    <Fragment key={key}>
      {parts.map((part, i) => {
        if (part.startsWith("**") && part.endsWith("**")) {
          return <strong key={i}>{part.slice(2, -2)}</strong>;
        }
        if (part.startsWith("*") && part.endsWith("*")) {
          return <em key={i}>{part.slice(1, -1)}</em>;
        }
        return <Fragment key={i}>{part}</Fragment>;
      })}
    </Fragment>
  );
}

export function Markdown({ content }: { content: string }) {
  const blocks = content.split(/\n\s*\n/);

  return (
    <div className="space-y-5 text-[15px] leading-relaxed text-muted-foreground [&_strong]:font-semibold [&_strong]:text-foreground">
      {blocks.map((block, i) => {
        const trimmed = block.trim();
        if (!trimmed) return null;

        if (trimmed.startsWith("### ")) {
          return (
            <h3 key={i} className="pt-2 text-lg font-semibold text-foreground">
              {renderInline(trimmed.slice(4), i)}
            </h3>
          );
        }
        if (trimmed.startsWith("## ")) {
          return (
            <h2 key={i} className="pt-4 text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
              {renderInline(trimmed.slice(3), i)}
            </h2>
          );
        }

        const lines = trimmed.split("\n").map((l) => l.trim());

        if (lines.every((l) => l.startsWith("- "))) {
          return (
            <ul key={i} className="list-disc space-y-2 pl-5 marker:text-primary">
              {lines.map((l, j) => (
                <li key={j}>{renderInline(l.slice(2), j)}</li>
              ))}
            </ul>
          );
        }

        if (lines.every((l) => /^\d+\.\s/.test(l))) {
          return (
            <ol key={i} className="list-decimal space-y-2 pl-5 marker:text-primary">
              {lines.map((l, j) => (
                <li key={j}>{renderInline(l.replace(/^\d+\.\s/, ""), j)}</li>
              ))}
            </ol>
          );
        }

        return <p key={i}>{renderInline(trimmed, i)}</p>;
      })}
    </div>
  );
}
