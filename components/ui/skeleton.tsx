import { cn } from "@/lib/utils";

/** Shimmer placeholder used by every loading.tsx skeleton. */
function Skeleton({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "animate-pulse rounded-lg bg-muted/80",
        className,
      )}
      {...props}
    />
  );
}

export { Skeleton };
