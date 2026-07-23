import { Skeleton } from "@/components/ui/skeleton";

export default function BlogLoading() {
  return (
    <div>
      <div className="border-b border-border/60">
        <div className="container py-20 sm:py-28">
          <Skeleton className="h-4 w-24" />
          <Skeleton className="mt-4 h-12 w-full max-w-md" />
          <Skeleton className="mt-6 h-5 w-full max-w-lg" />
        </div>
      </div>
      <div className="container py-20">
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="rounded-xl border border-border bg-card p-6">
              <div className="flex gap-3">
                <Skeleton className="h-5 w-20 rounded-full" />
                <Skeleton className="h-5 w-16" />
              </div>
              <Skeleton className="mt-4 h-6 w-full" />
              <Skeleton className="mt-2 h-6 w-3/4" />
              <Skeleton className="mt-4 h-4 w-full" />
              <Skeleton className="mt-2 h-4 w-5/6" />
              <Skeleton className="mt-6 h-3 w-24" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
