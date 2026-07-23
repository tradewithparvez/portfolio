"use client";

import Link from "next/link";
import { useOptimistic, useTransition } from "react";
import { Loader2, Pencil, Trash2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { deleteArticle } from "@/lib/actions/articles";
import { formatDate } from "@/lib/utils";

export interface ContentRow {
  id: string;
  title: string;
  type: string;
  status: string;
  published_at: string | null;
}

/** Article list with edit links and optimistic delete (same UX as trades). */
export function ContentTable({ rows }: { rows: ContentRow[] }) {
  const [isPending, startTransition] = useTransition();
  const [optimisticRows, removeOptimistic] = useOptimistic(
    rows,
    (current, deletedId: string) => current.filter((r) => r.id !== deletedId),
  );

  function handleDelete(row: ContentRow) {
    if (!window.confirm(`Delete "${row.title}"? This cannot be undone.`)) return;
    startTransition(async () => {
      removeOptimistic(row.id);
      await deleteArticle(row.id);
    });
  }

  if (optimisticRows.length === 0) {
    return (
      <div className="rounded-xl border border-dashed border-border p-12 text-center text-sm text-muted-foreground">
        No articles yet — create the first one with “New article”.
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-xl border border-border">
      <table className="w-full min-w-[640px] text-sm">
        <thead>
          <tr className="border-b border-border bg-card text-left text-xs uppercase tracking-wider text-muted-foreground">
            <th scope="col" className="px-4 py-3 font-medium">Title</th>
            <th scope="col" className="px-4 py-3 font-medium">Type</th>
            <th scope="col" className="px-4 py-3 font-medium">Status</th>
            <th scope="col" className="px-4 py-3 font-medium">Published</th>
            <th scope="col" className="px-4 py-3 text-right font-medium">
              <span className="sr-only">Actions</span>
              {isPending && (
                <Loader2
                  className="ml-auto size-3.5 animate-spin"
                  aria-label="Saving"
                />
              )}
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {optimisticRows.map((row) => (
            <tr key={row.id} className="transition-colors hover:bg-accent/50">
              <td className="px-4 py-3 font-medium">
                <Link
                  href={`/admin/content/${row.id}`}
                  className="focus-ring rounded-sm hover:text-primary"
                >
                  {row.title}
                </Link>
              </td>
              <td className="px-4 py-3 capitalize text-muted-foreground">
                {row.type}
              </td>
              <td className="px-4 py-3">
                <Badge
                  variant={row.status === "published" ? "profit" : "neutral"}
                >
                  {row.status}
                </Badge>
              </td>
              <td className="px-4 py-3 text-muted-foreground">
                {row.published_at ? formatDate(row.published_at) : "—"}
              </td>
              <td className="px-4 py-3">
                <div className="flex items-center justify-end gap-1">
                  <Link
                    href={`/admin/content/${row.id}`}
                    className="focus-ring rounded-md p-2 text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
                    aria-label={`Edit ${row.title}`}
                  >
                    <Pencil className="size-4" aria-hidden />
                  </Link>
                  <button
                    type="button"
                    onClick={() => handleDelete(row)}
                    className="focus-ring rounded-md p-2 text-muted-foreground transition-colors hover:bg-loss/10 hover:text-loss"
                    aria-label={`Delete ${row.title}`}
                  >
                    <Trash2 className="size-4" aria-hidden />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
