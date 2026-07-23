"use client";

import { useActionState } from "react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { CheckCircle2, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { upsertTrade } from "@/lib/actions/trades";
import { initialActionState } from "@/lib/validations";

const selectClass =
  "focus-ring flex h-10 w-full rounded-lg border border-input bg-secondary/50 px-3.5 text-sm text-foreground";

function Field({
  label,
  htmlFor,
  errors,
  children,
}: {
  label: string;
  htmlFor: string;
  errors?: string[];
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-2">
      <Label htmlFor={htmlFor}>{label}</Label>
      {children}
      {errors?.[0] && (
        <p className="text-xs text-loss" role="alert">
          {errors[0]}
        </p>
      )}
    </div>
  );
}

export function TradeForm() {
  const router = useRouter();
  const [state, formAction, pending] = useActionState(
    upsertTrade,
    initialActionState,
  );

  useEffect(() => {
    if (state.ok) {
      const timer = setTimeout(() => router.push("/admin/trades"), 800);
      return () => clearTimeout(timer);
    }
  }, [state.ok, router]);

  const errors = state.fieldErrors ?? {};

  return (
    <form action={formAction} className="space-y-6">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Symbol" htmlFor="symbol" errors={errors.symbol}>
          <Input id="symbol" name="symbol" required placeholder="EURUSD" />
        </Field>
        <Field label="Market" htmlFor="market" errors={errors.market}>
          <select id="market" name="market" className={selectClass} defaultValue="forex">
            <option value="forex">Forex</option>
            <option value="crypto">Crypto</option>
            <option value="indices">Indices</option>
            <option value="commodities">Commodities</option>
            <option value="stocks">Stocks</option>
          </select>
        </Field>
        <Field label="Direction" htmlFor="direction" errors={errors.direction}>
          <select id="direction" name="direction" className={selectClass} defaultValue="long">
            <option value="long">Long</option>
            <option value="short">Short</option>
          </select>
        </Field>
        <Field label="Outcome" htmlFor="outcome" errors={errors.outcome}>
          <select id="outcome" name="outcome" className={selectClass} defaultValue="open">
            <option value="open">Open</option>
            <option value="win">Win</option>
            <option value="loss">Loss</option>
            <option value="breakeven">Breakeven</option>
          </select>
        </Field>
        <Field label="Timeframe" htmlFor="timeframe" errors={errors.timeframe}>
          <Input id="timeframe" name="timeframe" required placeholder="H1" />
        </Field>
        <Field label="Setup name" htmlFor="setup_name" errors={errors.setup_name}>
          <Input
            id="setup_name"
            name="setup_name"
            required
            placeholder="London Breakout Retest"
          />
        </Field>
        <Field label="Entry price" htmlFor="entry_price" errors={errors.entry_price}>
          <Input id="entry_price" name="entry_price" type="number" step="any" required />
        </Field>
        <Field label="Stop loss" htmlFor="stop_loss" errors={errors.stop_loss}>
          <Input id="stop_loss" name="stop_loss" type="number" step="any" required />
        </Field>
        <Field label="Take profit (optional)" htmlFor="take_profit" errors={errors.take_profit}>
          <Input id="take_profit" name="take_profit" type="number" step="any" />
        </Field>
        <Field label="Exit price (optional)" htmlFor="exit_price" errors={errors.exit_price}>
          <Input id="exit_price" name="exit_price" type="number" step="any" />
        </Field>
        <Field label="Result in R (e.g. 2.5 or -1)" htmlFor="result_r" errors={errors.result_r}>
          <Input id="result_r" name="result_r" type="number" step="0.1" />
        </Field>
        <Field label="Entry date" htmlFor="entered_at" errors={errors.entered_at}>
          <Input id="entered_at" name="entered_at" type="datetime-local" required />
        </Field>
      </div>

      <Field label="Analysis (markdown)" htmlFor="analysis" errors={errors.analysis}>
        <Textarea
          id="analysis"
          name="analysis"
          rows={8}
          placeholder="## The setup&#10;&#10;What the market was doing, why this qualified, how it played out…"
        />
      </Field>

      <Field label="Lesson" htmlFor="lessons" errors={errors.lessons}>
        <Textarea
          id="lessons"
          name="lessons"
          rows={3}
          placeholder="The one thing this trade taught or confirmed."
        />
      </Field>

      <div className="flex flex-wrap items-center gap-6">
        <label className="flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            name="is_featured"
            value="true"
            className="size-4 accent-[hsl(var(--primary))]"
          />
          Feature on homepage
        </label>
        <Field label="Status" htmlFor="status">
          <select id="status" name="status" className={selectClass} defaultValue="published">
            <option value="draft">Draft</option>
            <option value="published">Published</option>
          </select>
        </Field>
      </div>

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
        Save trade
      </Button>
    </form>
  );
}
