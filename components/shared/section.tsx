import { cn } from "@/lib/utils";
import { Reveal } from "@/components/motion/reveal";

interface SectionProps {
  id?: string;
  eyebrow?: string;
  title?: string;
  description?: string;
  children: React.ReactNode;
  className?: string;
  /** Center the heading block (default: left-aligned). */
  centered?: boolean;
}

/**
 * Standard page section: generous vertical rhythm, optional eyebrow /
 * title / description heading block. Keeps every page visually consistent.
 */
export function Section({
  id,
  eyebrow,
  title,
  description,
  children,
  className,
  centered = false,
}: SectionProps) {
  return (
    <section id={id} className={cn("py-20 sm:py-28", className)}>
      <div className="container">
        {(eyebrow || title || description) && (
          <Reveal
            className={cn(
              "mb-12 max-w-2xl sm:mb-16",
              centered && "mx-auto text-center",
            )}
          >
            {eyebrow && (
              <p className="mb-3 text-sm font-medium uppercase tracking-[0.2em] text-primary">
                {eyebrow}
              </p>
            )}
            {title && (
              <h2 className="text-balance text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                {title}
              </h2>
            )}
            {description && (
              <p className="mt-4 text-balance text-base leading-relaxed text-muted-foreground sm:text-lg">
                {description}
              </p>
            )}
          </Reveal>
        )}
        {children}
      </div>
    </section>
  );
}
