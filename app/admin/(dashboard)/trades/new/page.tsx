import { TradeForm } from "@/components/admin/trade-form";

export const dynamic = "force-dynamic";

export default function NewTradePage() {
  return (
    <div className="max-w-2xl">
      <header className="mb-8">
        <h1 className="text-2xl font-semibold tracking-tight">Log a trade</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Published trades appear in the public journal immediately. Save as
          draft to review later.
        </p>
      </header>
      <TradeForm />
    </div>
  );
}
