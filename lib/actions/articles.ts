"use server";

import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/auth";
import { createAdminClient } from "@/lib/supabase/admin";
import { slugify } from "@/lib/utils";
import { articleSchema, type ActionState } from "@/lib/validations";

function revalidateArticlePages() {
  revalidatePath("/blog", "layout");
  revalidatePath("/research", "layout");
  revalidatePath("/sitemap.xml");
}

export async function upsertArticle(
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const auth = await requireAdmin();
  if (!auth.ok) return { ok: false, message: auth.message };

  const parsed = articleSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) {
    return {
      ok: false,
      message: "Please fix the highlighted fields.",
      fieldErrors: parsed.error.flatten().fieldErrors,
    };
  }

  const db = createAdminClient();
  if (!db) return { ok: false, message: "Supabase is not configured." };

  const id = (formData.get("id") as string) || undefined;
  const d = parsed.data;
  const now = new Date().toISOString();

  const tags = d.tags
    .split(",")
    .map((t) => t.trim())
    .filter(Boolean);

  // Estimate reading time from word count when the field is left blank.
  const words = d.content.split(/\s+/).length;
  const readingMinutes =
    d.reading_minutes === "" || d.reading_minutes == null
      ? Math.max(1, Math.round(words / 220))
      : d.reading_minutes;

  const record = {
    type: d.type,
    title: d.title,
    excerpt: d.excerpt,
    content: d.content,
    category: d.category,
    tags,
    reading_minutes: readingMinutes,
    cover_image_url: d.cover_image_url || null,
    status: d.status,
    updated_at: now,
  };

  if (id) {
    // Editing: keep the existing slug so published URLs never break, and
    // stamp published_at only the first time the article goes live.
    const { data: existing } = await db
      .from("articles")
      .select("published_at")
      .eq("id", id)
      .maybeSingle();

    const published_at =
      d.status === "published"
        ? (existing?.published_at ?? now)
        : (existing?.published_at ?? null);

    const { error } = await db
      .from("articles")
      .update({ ...record, published_at })
      .eq("id", id);

    if (error) return { ok: false, message: `Save failed: ${error.message}` };
    revalidateArticlePages();
    return { ok: true, message: "Article updated." };
  }

  const insert = (slug: string) =>
    db.from("articles").insert({
      ...record,
      slug,
      published_at: d.status === "published" ? now : null,
    });

  let { error } = await insert(slugify(d.title));
  // 23505 = unique violation on (type, slug): retry once with a suffix.
  if (error?.code === "23505") {
    ({ error } = await insert(
      `${slugify(d.title)}-${Date.now().toString(36)}`,
    ));
  }
  if (error) return { ok: false, message: `Save failed: ${error.message}` };

  revalidateArticlePages();
  return { ok: true, message: "Article created." };
}

export async function deleteArticle(id: string): Promise<ActionState> {
  const auth = await requireAdmin();
  if (!auth.ok) return { ok: false, message: auth.message };

  const db = createAdminClient();
  if (!db) return { ok: false, message: "Supabase is not configured." };

  const { error } = await db.from("articles").delete().eq("id", id);
  if (error) return { ok: false, message: `Delete failed: ${error.message}` };

  revalidateArticlePages();
  return { ok: true, message: "Article deleted." };
}
