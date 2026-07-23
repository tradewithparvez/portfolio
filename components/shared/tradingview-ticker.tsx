"use client";

import { useEffect, useRef } from "react";

/**
 * TradingView ticker-tape widget. Loaded client-side after hydration so it
 * never blocks first paint; the container reserves height to avoid layout
 * shift. Degrades to an empty strip if the script is blocked.
 */
export function TradingViewTicker() {
  const containerRef = useRef<HTMLDivElement>(null);
  const loadedRef = useRef(false);

  useEffect(() => {
    if (loadedRef.current || !containerRef.current) return;
    loadedRef.current = true;

    const script = document.createElement("script");
    script.src =
      "https://s3.tradingview.com/external-embedding/embed-widget-ticker-tape.js";
    script.async = true;
    script.innerHTML = JSON.stringify({
      symbols: [
        { proName: "FX:EURUSD", title: "EUR/USD" },
        { proName: "FX:GBPUSD", title: "GBP/USD" },
        { proName: "OANDA:XAUUSD", title: "Gold" },
        { proName: "BITSTAMP:BTCUSD", title: "Bitcoin" },
        { proName: "FOREXCOM:NAS100", title: "Nasdaq 100" },
        { proName: "FOREXCOM:DJI", title: "Dow Jones" },
      ],
      showSymbolLogo: true,
      colorTheme: "dark",
      isTransparent: true,
      displayMode: "adaptive",
      locale: "en",
    });
    containerRef.current.appendChild(script);
  }, []);

  return (
    <div
      className="h-[46px] w-full overflow-hidden border-y border-border/60 bg-card/40"
      aria-hidden
    >
      <div ref={containerRef} className="tradingview-widget-container" />
    </div>
  );
}
