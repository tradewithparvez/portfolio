"use server";

import { createAdminClient } from "@/lib/supabase/admin";
import { newsletterSchema, type ActionState } from "@/lib/validations";

export async function subscribeToNewsletter(
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const parsed = newsletterSchema.safeParse({
    email: formData.get("email"),
    website: formData.get("website"),
  });

  if (!parsed.success) {
    return {
      ok: false,
      message: "Please check your email address.",
      fieldErrors: parsed.error.flatten().fieldErrors,
    };
  }

  // Honeypot triggered — pretend success, store nothing.
  if (parsed.data.website) {
    return { ok: true, message: "You're on the list. Welcome aboard." };
  }

  const db = createAdminClient();
  if (db) {
    const { error } = await db
      .from("subscribers")
      .upsert(
        { email: parsed.data.email.toLowerCase(), source: "website" },
        { onConflict: "email", ignoreDuplicates: true },
      );
    if (error) {
      return {
        ok: false,
        message: "Something went wrong — please try again in a moment.",
      };
    }
  }

  return {
    ok: true,
    message: "You're on the list. One honest email a week — no noise.",
  };
}
