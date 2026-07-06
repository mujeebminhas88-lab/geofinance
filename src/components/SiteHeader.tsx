import { Link } from "@tanstack/react-router";
import logoImg from "@/src/assets/geofnc-linkedin-logo-green-dot-removebg-preview (1).png";
import { useEffect, useRef } from "react";

// REMOVED: /blog and /newsletter-archive — articles publish under categories only
// REMOVED: "Freedom" — renamed to "Global Mobility"
const contentLinks = [
  { to: "/geopolitics", label: "Geopolitics" },
  { to: "/investing", label: "Investing" },
  { to: "/money-macro", label: "Money & Macro" },
  { to: "/global-mobility", label: "Global Mobility" },
] as const;

// REMOVED: /reviews (fake AI content)
// RENAMED: Offshore Guide → Escape Hatch Guide
const resourceLinks = [
  { to: "/offshore-guide", label: "Escape Hatch Guide" },
  { to: "/reading-list", label: "Reading List" },
] as const;

// NEW: Official TradingView Ticker Tape — clickable symbols open TradingView charts
function TradingViewTicker() {
  const containerRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!containerRef.current) return;
    const script = document.createElement("script");
    script.src = "https://s3.tradingview.com/external-embedding/embed-widget-ticker-tape.js";
    script.async = true;
    script.innerHTML = JSON.stringify({
      symbols: [
        { proName: "FOREXCOM:SPXUSD", title: "S&P 500" },
        { proName: "FOREXCOM:NSXUSD", title: "Nasdaq 100" },
        { proName: "FX_IDC:EURUSD", title: "EUR/USD" },
        { proName: "FX_IDC:USDJPY", title: "USD/JPY" },
        { proName: "COMEX:GC1!", title: "Gold" },
        { proName: "NYMEX:CL1!", title: "Crude Oil" },
        { proName: "CRYPTO:BTCUSD", title: "Bitcoin" },
        { proName: "CRYPTO:ETHUSD", title: "Ethereum" },
      ],
      showSymbolLogo: true,
      colorTheme: "dark",
      isTransparent: true,
      displayMode: "adaptive",
      locale: "en",
    });
    containerRef.current.appendChild(script);
    return () => {
      if (containerRef.current) containerRef.current.innerHTML = "";
    };
  }, []);
  return (
    <div className="tradingview-widget-container w-full h-12 border-b border-border" ref={containerRef}>
      <div className="tradingview-widget-container__widget"></div>
    </div>
  );
}

export function SiteHeader() {
  return (
    <>
      {/* TradingView Live Ticker — replaces the old broken MarketTicker */}
      <TradingViewTicker />

      {/* REMOVED: "SYSTEM ACTIVE" and "GEO-RISK: ELEVATED" status bar entirely */}

      {/* Nav */}
      <nav className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
        <div className="flex items-center w-full">
         <Link to="/" className="px-6 py-4 border-r border-border flex-shrink-0 flex items-center">
  <img 
    src=src/assets/geofnc-linkedin-logo-green-dot-removebg-preview (1).png 
    alt="GeoFinanced" 
    className="h-8 w-auto" 
  />
</Link>
          <div className="hidden md:flex">
            <div className="group relative border-r border-border">
              <button className="px-8 py-5 text-xs font-bold uppercase tracking-widest hover:bg-accent hover:text-accent-foreground transition-colors">
                Content
              </button>
              <div className="absolute top-full left-0 hidden group-hover:block bg-background border border-border w-64 p-4 space-y-2">
                {contentLinks.map((l) => (
                  <Link key={l.to} to={l.to} className="block text-xs uppercase hover:text-accent">
                    {l.label}
                  </Link>
                ))}
              </div>
            </div>
            <div className="group relative border-r border-border">
              <button className="px-8 py-5 text-xs font-bold uppercase tracking-widest hover:bg-accent hover:text-accent-foreground transition-colors">
                Resources
              </button>
              <div className="absolute top-full left-0 hidden group-hover:block bg-background border border-border w-64 p-4 space-y-2">
                {resourceLinks.map((l) => (
                  <Link key={l.to} to={l.to} className="block text-xs uppercase hover:text-accent">
                    {l.label}
                  </Link>
                ))}
              </div>
            </div>
            <Link
              to="/about"
              className="px-8 py-5 text-xs font-bold uppercase tracking-widest border-r border-border hover:bg-accent hover:text-accent-foreground transition-colors"
            >
              About
            </Link>
          </div>
          
          {/* Right side: Social links + Subscribe */}
          <div className="px-6 flex items-center gap-4 ml-auto flex-shrink-0">
            <a
              href="https://www.linkedin.com/in/mujeeb-ur-rehman-87a26b384/"
              target="_blank"
              rel="noreferrer"
              className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground hover:text-accent transition-colors"
            >
              LinkedIn
            </a>
            <a
              href="https://www.instagram.com/geofinanced/"
              target="_blank"
              rel="noreferrer"
              className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground hover:text-accent transition-colors"
            >
              Instagram
            </a>
            <button
              onClick={() => document.getElementById('subscribe')?.scrollIntoView({ behavior: 'smooth' })}
              className="bg-accent text-accent-foreground text-xs font-black px-6 py-3 uppercase tracking-tighter hover:bg-foreground transition-colors"
            >
              Subscribe
            </button>
          </div>
        </div>
      </nav>
    </>
  );
}
