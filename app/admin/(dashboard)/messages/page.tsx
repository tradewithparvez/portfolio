import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { createServerSupabase } from "@/lib/supabase/server";
import { formatDate } from "@/lib/utils";
import type { ContactMessage } from "@/lib/types";

export const dynamic = "force-dynamic";

export default async function AdminMessagesPage() {
  const supabase = await createServerSupabase();
  if (!supabase) return null;

  const { data } = await supabase
    .from("contact_messages")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(100);

  const messages = (data ?? []) as ContactMessage[];

  return (
    <div className="max-w-3xl">
      <header className="mb-8">
        <h1 className="text-2xl font-semibold tracking-tight">Messages</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Contact form submissions, newest first.
        </p>
      </header>

      {messages.length === 0 ? (
        <div className="rounded-xl border border-dashed border-border p-12 text-center text-sm text-muted-foreground">
          No messages yet.
        </div>
      ) : (
        <ul className="space-y-4">
          {messages.map((msg) => (
            <li key={msg.id}>
              <Card>
                <CardContent className="p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <p className="font-medium">{msg.name}</p>
                      <a
                        href={`mailto:${msg.email}`}
                        className="focus-ring rounded-sm text-sm text-primary hover:underline"
                      >
                        {msg.email}
                      </a>
                    </div>
                    <div className="flex items-center gap-3">
                      <Badge variant={msg.status === "new" ? "profit" : "neutral"}>
                        {msg.status}
                      </Badge>
                      <span className="text-xs text-muted-foreground">
                        {formatDate(msg.created_at)}
                      </span>
                    </div>
                  </div>
                  <p className="mt-4 text-sm font-medium">{msg.subject}</p>
                  <p className="mt-2 whitespace-pre-wrap text-sm leading-relaxed text-muted-foreground">
                    {msg.message}
                  </p>
                </CardContent>
              </Card>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
