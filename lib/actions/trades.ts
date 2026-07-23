"use server";

import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/auth";
import { createAdminClient } from "@/lib/supabase/admin";
import { slugify } from "@/lib/utils";
import { tradeSchema, type ActionState } from "@/lib/validations";

function revalidateTradePages() {
  revalidatePath("/");
  revalidatePath("/journal");
  revalidatePath("/admin/trades");
}

export async function upsertTrade(
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const auth = await requireAdmin();
  if (!auth.ok) return { ok: false, message: auth.message };

  const parsed = tradeSchema.safeParse(Object.fromEntries(formData));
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
  const record = {
    ...d,
    exit_price: d.exit_price === "" ? null : d.exit_price,
    take_profit: d.take_profit === "" ? null : d.take_profit,
    result_r: d.result_r === "" ? null : d.result_r,
    slug: slugify(`${d.symbol}-${d.setup_name}-${d.entered_at.slice(0, 10)}`),
    updated_at: new Date().toISOString(),
  };

  const { error } = id
    ? await db.from("trades").update(record).eq("id", id)
    : await db.from("trades").insert(record);

  if (error) {
    return { ok: false, message: `Save failed: ${error.message}` };
  }

  revalidateTradePages();
  return { ok: true, message: id ? "Trade updated." : "Trade logged." };
}

export async function deleteTrade(id: string): Promise<ActionState> {
  const auth = await requireAdmin();
  if (!auth.ok) return { ok: false, message: auth.message };

  const db = createAdminClient();
  if (!db) return { ok: false, message: "Supabase is not configured." };

  const { error } = await db.from("trades").delete().eq("id", id);
  if (error) return { ok: false, message: `Delete failed: ${error.message}` };

  revalidateTradePages();
  return { ok: true, message: "Trade deleted." };
}
