import Link from "next/link";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ContentTable, type ContentRow } from "@/components/admin/content-table";
import { createServerSupabase } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

export default async function AdminContentPage() {
  const supabase = await createServerSupabase();
  if (!supabase) return null;

  const { data } = await supabase
    .from("articles")
    .select("id, title, type, status, published_at")
    .order("created_at", { ascending: false })
    .limit(100);

  const rows = (data ?? []) as ContentRow[];

  return (
    <div className="max-w-4xl">
      <header className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Content</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {rows.length} blog posts and research articles. Click a title to
            edit it.
          </p>
        </div>
        <Button asChild>
          <Link href="/admin/content/new">
            <Plus className="size-4" aria-hidden />
            New article
          </Link>
        </Button>
      </header>

      <ContentTable rows={rows} />
    </div>
  );
}
