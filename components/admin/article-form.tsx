"use client";

import { useActionState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { CheckCircle2, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { upsertArticle } from "@/lib/actions/articles";
import { initialActionState } from "@/lib/validations";
import type { Article } from "@/lib/types";

const selectClass =
  "focus-ring flex h-10 w-full rounded-lg border border-input bg-secondary/50 px-3.5 text-sm text-foreground";

function Field({
  label,
  htmlFor,
  hint,
  errors,
  children,
}: {
  label: string;
  htmlFor: string;
  hint?: string;
  errors?: string[];
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-2">
      <Label htmlFor={htmlFor}>{label}</Label>
      {children}
      {hint && !errors?.[0] && (
        <p className="text-xs text-muted-foreground/70">{hint}</p>
      )}
      {errors?.[0] && (
        <p className="text-xs text-loss" role="alert">
          {errors[0]}
        </p>
      )}
    </div>
  );
}

/** Create/edit form for blog posts and research articles. */
export function ArticleForm({ article }: { article?: Article & { type?: string } }) {
  const router = useRouter();
  const [state, formAction, pending] = useActionState(
    upsertArticle,
    initialActionState,
  );

  useEffect(() => {
    if (state.ok) {
      const timer = setTimeout(() => router.push("/admin/content"), 800);
      return () => clearTimeout(timer);
    }
  }, [state.ok, router]);

  const errors = state.fieldErrors ?? {};

  return (
    <form action={formAction} className="space-y-6">
      {article && <input type="hidden" name="id" value={article.id} />}

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Type" htmlFor="type" errors={errors.type}>
          <select
            id="type"
            name="type"
            className={selectClass}
            defaultValue={article?.type ?? "blog"}
          >
            <option value="blog">Blog post</option>
            <option value="research">Research article</option>
          </select>
        </Field>
        <Field label="Category" htmlFor="category" errors={errors.category}>
          <Input
            id="category"
            name="category"
            required
            placeholder="Risk Management"
            defaultValue={article?.category}
          />
        </Field>
      </div>

      <Field label="Title" htmlFor="title" errors={errors.title}>
        <Input
          id="title"
          name="title"
          required
          placeholder="Why I Publish My Losing Trades"
          defaultValue={article?.title}
        />
      </Field>

      <Field
        label="Excerpt"
        htmlFor="excerpt"
        hint="Shown on cards and in search results — one or two sentences."
        errors={errors.excerpt}
      >
        <Textarea
          id="excerpt"
          name="excerpt"
          required
          rows={2}
          defaultValue={article?.excerpt}
        />
      </Field>

      <Field
        label="Content (markdown)"
        htmlFor="content"
        hint="Supports ## and ### headings, - bullet lists, 1. numbered lists, **bold** and *italic*."
        errors={errors.content}
      >
        <Textarea
          id="content"
          name="content"
          required
          rows={18}
          className="font-mono text-[13px]"
          placeholder={"## The problem\n\nStart writing…"}
          defaultValue={article?.content}
        />
      </Field>

      <div className="grid gap-5 sm:grid-cols-3">
        <Field
          label="Tags"
          htmlFor="tags"
          hint="Comma-separated."
          errors={errors.tags}
        >
          <Input
            id="tags"
            name="tags"
            placeholder="risk, journaling"
            defaultValue={article?.tags.join(", ")}
          />
        </Field>
        <Field
          label="Reading minutes"
          htmlFor="reading_minutes"
          hint="Leave blank to auto-calculate."
          errors={errors.reading_minutes}
        >
          <Input
            id="reading_minutes"
            name="reading_minutes"
            type="number"
            min={1}
            defaultValue={article?.reading_minutes}
          />
        </Field>
        <Field label="Status" htmlFor="status" errors={errors.status}>
          <select
            id="status"
            name="status"
            className={selectClass}
            defaultValue={article?.status ?? "draft"}
          >
            <option value="draft">Draft</option>
            <option value="published">Published</option>
            <option value="archived">Archived</option>
          </select>
        </Field>
      </div>

      <Field
        label="Cover image URL (optional)"
        htmlFor="cover_image_url"
        hint="Paste a public URL, e.g. from the trade-charts storage bucket."
        errors={errors.cover_image_url}
      >
        <Input
          id="cover_image_url"
          name="cover_image_url"
          type="url"
          placeholder="https://…"
          defaultValue={article?.cover_image_url ?? ""}
        />
      </Field>

      {state.message && (
        <p
          className={`flex items-center gap-2 text-sm ${state.ok ? "text-profit" : "text-loss"}`}
          role={state.ok ? "status" : "alert"}
        >
          {state.ok && <CheckCircle2 className="size-4" aria-hidden />}
          {state.message}
        </p>
      )}

      <Button type="submit" disabled={pending}>
        {pending && <Loader2 className="size-4 animate-spin" aria-hidden />}
        {article ? "Save changes" : "Create article"}
      </Button>
    </form>
  );
}
