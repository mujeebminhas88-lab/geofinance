import { useEffect, useState } from "react";

type Ticker = {
  symbol: string;
  label: string;
  price: number;
  changePct: number;
};

const PAIRS: { symbol: string; label: string }[] = [
  { symbol: "BTCUSDT", label: "BTC/USD" },
  { symbol: "ETHUSDT", label: "ETH/USD" },
  { symbol: "SOLUSDT", label: "SOL/USD" },
  { symbol: "BNBUSDT", label: "BNB/USD" },
  { symbol: "XRPUSDT", label: "XRP/USD" },
  { symbol: "ADAUSDT", label: "ADA/USD" },
  { symbol: "DOGEUSDT", label: "DOGE/USD" },
  { symbol: "AVAXUSDT", label: "AVAX/USD" },
  { symbol: "LINKUSDT", label: "LINK/USD" },
  { symbol: "MATICUSDT", label: "MATIC/USD" },
  { symbol: "DOTUSDT", label: "DOT/USD" },
  { symbol: "LTCUSDT", label: "LTC/USD" },
];

function formatPrice(n: number) {
  if (n >= 1000) return n.toLocaleString("en-US", { maximumFractionDigits: 2 });
  if (n >= 1) return n.toFixed(2);
  return n.toFixed(4);
}

export function MarketTicker() {
  const [data, setData] = useState<Ticker[]>([]);

  useEffect(() => {
    let cancelled = false;
    const symbolsParam = encodeURIComponent(JSON.stringify(PAIRS.map((p) => p.symbol)));
    const url = `https://api.binance.com/api/v3/ticker/24hr?symbols=${symbolsParam}`;

    const fetchData = async () => {
      try {
        const res = await fetch(url);
        if (!res.ok) return;
        const json = (await res.json()) as Array<{
          symbol: string;
          lastPrice: string;
          priceChangePercent: string;
        }>;
        if (cancelled) return;
        const mapped: Ticker[] = PAIRS.map((p) => {
          const row = json.find((j) => j.symbol === p.symbol);
          return {
            symbol: p.symbol,
            label: p.label,
            price: row ? parseFloat(row.lastPrice) : 0,
            changePct: row ? parseFloat(row.priceChangePercent) : 0,
          };
        }).filter((t) => t.price > 0);
        setData(mapped);
      } catch {
        // network error — keep prior data
      }
    };

    fetchData();
    const id = setInterval(fetchData, 30_000);
    return () => {
      cancelled = true;
      clearInterval(id);
    };
  }, []);

  const items = data.length > 0 ? data : PAIRS.map((p) => ({ ...p, price: 0, changePct: 0 }));
  // Duplicate for seamless marquee loop
  const loop = [...items, ...items];

  return (
    <div className="border-b border-border bg-background overflow-hidden relative">
      <div className="flex items-center">
        <span className="shrink-0 px-3 py-2 border-r border-border text-[10px] font-mono font-bold uppercase tracking-widest text-accent bg-background z-10">
          ● LIVE
        </span>
        <div className="ticker-track flex whitespace-nowrap">
          {loop.map((t, i) => (
            <div
              key={`${t.symbol}-${i}`}
              className="flex items-center gap-2 px-5 py-2 border-r border-border text-[10px] font-mono uppercase tracking-widest"
            >
              <span className="text-muted-foreground">{t.label}</span>
              <span className="text-foreground font-bold">
                {t.price > 0 ? `$${formatPrice(t.price)}` : "—"}
              </span>
              {t.price > 0 && (
                <span
                  className={
                    t.changePct >= 0 ? "text-accent" : "text-destructive"
                  }
                >
                  {t.changePct >= 0 ? "▲" : "▼"} {Math.abs(t.changePct).toFixed(2)}%
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
