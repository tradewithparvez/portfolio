"use server";

import { createAdminClient } from "@/lib/supabase/admin";
import { contactSchema, type ActionState } from "@/lib/validations";

export async function sendContactMessage(
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const parsed = contactSchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    subject: formData.get("subject"),
    message: formData.get("message"),
    website: formData.get("website"),
  });

  if (!parsed.success) {
    return {
      ok: false,
      message: "Please fix the highlighted fields.",
      fieldErrors: parsed.error.flatten().fieldErrors,
    };
  }

  if (parsed.data.website) {
    return { ok: true, message: "Message sent — I'll get back to you soon." };
  }

  const db = createAdminClient();
  if (db) {
    const { website: _hp, ...record } = parsed.data;
    const { error } = await db.from("contact_messages").insert(record);
    if (error) {
      return {
        ok: false,
        message: "Couldn't send your message — please try again.",
      };
    }
  }

  return {
    ok: true,
    message: "Message sent — I read everything and reply within 48 hours.",
  };
}
