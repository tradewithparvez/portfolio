import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="flex min-h-dvh flex-col items-center justify-center px-6 text-center">
      <p className="font-mono text-sm uppercase tracking-[0.3em] text-primary">
        404
      </p>
      <h1 className="text-gradient mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
        This level doesn't exist
      </h1>
      <p className="mt-4 max-w-md text-muted-foreground">
        The page you're looking for was stopped out. Head back and try a
        different setup.
      </p>
      <Button asChild className="mt-8">
        <Link href="/">
          <ArrowLeft className="size-4" aria-hidden />
          Back to home
        </Link>
      </Button>
    </div>
  );
}
