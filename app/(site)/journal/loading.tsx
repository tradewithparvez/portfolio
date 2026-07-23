import { Skeleton } from "@/components/ui/skeleton";

/** Journal skeleton — mirrors the real card grid to avoid layout shift. */
export default function JournalLoading() {
  return (
    <div>
      <div className="border-b border-border/60">
        <div className="container py-20 sm:py-28">
          <Skeleton className="h-4 w-32" />
          <Skeleton className="mt-4 h-12 w-full max-w-lg" />
          <Skeleton className="mt-6 h-5 w-full max-w-md" />
        </div>
      </div>
      <div className="container py-20">
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="rounded-xl border border-border bg-card p-6">
              <div className="flex items-start justify-between">
                <div className="space-y-2">
                  <Skeleton className="h-6 w-24" />
                  <Skeleton className="h-4 w-36" />
                </div>
                <Skeleton className="h-5 w-16 rounded-full" />
              </div>
              <div className="mt-6 grid grid-cols-3 gap-4">
                <Skeleton className="h-10" />
                <Skeleton className="h-10" />
                <Skeleton className="h-10" />
              </div>
              <Skeleton className="mt-4 h-4 w-28" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
