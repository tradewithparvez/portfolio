import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { ArticleForm } from "@/components/admin/article-form";
import { createServerSupabase } from "@/lib/supabase/server";
import type { Article } from "@/lib/types";

export const dynamic = "force-dynamic";

interface Props {
  params: Promise<{ id: string }>;
}

export default async function EditArticlePage({ params }: Props) {
  const { id } = await params;
  const supabase = await createServerSupabase();
  if (!supabase) return null;

  const { data } = await supabase
    .from("articles")
    .select("*")
    .eq("id", id)
    .maybeSingle();

  if (!data) notFound();
  const article = data as Article & { type: "blog" | "research" };

  return (
    <div className="max-w-3xl">
      <Link
        href="/admin/content"
        className="focus-ring mb-6 inline-flex items-center gap-1.5 rounded-md text-sm text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft className="size-4" aria-hidden />
        All content
      </Link>

      <header className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Edit article</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            The public URL keeps its slug (
            <code className="font-mono text-foreground/80">/{article.type}/{article.slug}</code>
            ) even if you change the title.
          </p>
        </div>
        {article.status === "published" && (
          <Link
            href={`/${article.type}/${article.slug}`}
            target="_blank"
            className="focus-ring inline-flex items-center gap-1.5 rounded-md text-sm text-primary hover:underline"
          >
            View live
            <ExternalLink className="size-3.5" aria-hidden />
          </Link>
        )}
      </header>

      <ArticleForm article={article} />
    </div>
  );
}
