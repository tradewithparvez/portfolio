import type { Metadata } from "next";
import { CandlestickChart } from "lucide-react";
import { LoginForm } from "@/components/admin/login-form";
import { siteConfig } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Admin Login",
  robots: { index: false, follow: false },
};

export default function AdminLoginPage() {
  return (
    <div className="bg-grid flex min-h-dvh items-center justify-center px-6 [mask-image:radial-gradient(ellipse_at_center,black,transparent_80%)]">
      <div className="w-full max-w-sm">
        <div className="mb-8 text-center">
          <CandlestickChart
            className="mx-auto size-8 text-primary"
            aria-hidden
          />
          <h1 className="mt-4 text-xl font-semibold tracking-tight">
            {siteConfig.name} — Admin
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Sign in to manage the site
          </p>
        </div>
        <div className="glass rounded-2xl p-6">
          <LoginForm />
        </div>
      </div>
    </div>
  );
}
