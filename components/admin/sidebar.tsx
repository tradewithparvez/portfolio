"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  CandlestickChart,
  Inbox,
  LayoutDashboard,
  LineChart,
  LogOut,
  Mail,
  Newspaper,
} from "lucide-react";
import { signOut } from "@/lib/actions/auth";
import { cn } from "@/lib/utils";

const links = [
  { label: "Dashboard", href: "/admin", Icon: LayoutDashboard },
  { label: "Trades", href: "/admin/trades", Icon: LineChart },
  { label: "Content", href: "/admin/content", Icon: Newspaper },
  { label: "Messages", href: "/admin/messages", Icon: Inbox },
  { label: "Subscribers", href: "/admin/subscribers", Icon: Mail },
];

export function AdminSidebar({ userEmail }: { userEmail: string }) {
  const pathname = usePathname();

  return (
    <aside className="sticky top-0 flex h-dvh w-16 shrink-0 flex-col border-r border-border bg-card/50 lg:w-60">
      <div className="flex h-16 items-center gap-2 border-b border-border px-4 lg:px-5">
        <CandlestickChart className="size-5 shrink-0 text-primary" aria-hidden />
        <span className="hidden text-sm font-semibold lg:block">Admin Panel</span>
      </div>

      <nav className="flex-1 space-y-1 p-2 lg:p-3" aria-label="Admin navigation">
        {links.map(({ label, href, Icon }) => {
          const active =
            href === "/admin" ? pathname === href : pathname.startsWith(href);
          return (
            <Link
              key={href}
              href={href}
              aria-current={active ? "page" : undefined}
              className={cn(
                "focus-ring flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors",
                active
                  ? "bg-primary/10 text-primary"
                  : "text-muted-foreground hover:bg-accent hover:text-foreground",
              )}
            >
              <Icon className="size-4 shrink-0" aria-hidden />
              <span className="hidden lg:block">{label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-border p-3">
        <p className="hidden truncate px-3 pb-2 text-xs text-muted-foreground lg:block">
          {userEmail}
        </p>
        <form action={signOut}>
          <button
            type="submit"
            className="focus-ring flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
          >
            <LogOut className="size-4 shrink-0" aria-hidden />
            <span className="hidden lg:block">Sign out</span>
          </button>
        </form>
      </div>
    </aside>
  );
}
