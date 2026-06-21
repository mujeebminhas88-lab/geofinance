import { Link } from "@tanstack/react-router";
import { MarketTicker } from "./MarketTicker";

const contentLinks = [
  { to: "/blog", label: "Blog" },
  { to: "/newsletter-archive", label: "Newsletter Archive" },
  { to: "/geopolitics", label: "Geopolitics" },
  { to: "/investing", label: "Investing" },
  { to: "/money-macro", label: "Money & Macro" },
  { to: "/freedom", label: "Freedom" },
] as const;

const resourceLinks = [
  { to: "/offshore-guide", label: "Offshore Guide" },
  { to: "/reading-list", label: "Reading List" },
  { to: "/reviews", label: "Reviews" },
] as const;

export function SiteHeader() {
  return (
    <>
      {/* Live market ticker */}
      <MarketTicker />

      {/* Status / social bar */}
      <div className="border-b border-border py-2 px-6 flex justify-between items-center text-[10px] font-mono tracking-widest uppercase">
        <div className="flex gap-6">
          <span className="text-accent">● SYSTEM ACTIVE</span>
          <span className="hidden md:inline text-muted-foreground">GEO-RISK: ELEVATED</span>
        </div>
        <div className="flex gap-4 text-muted-foreground">
          <a href="https://twitter.com" target="_blank" rel="noreferrer" className="hover:text-accent">X / Twitter</a>
          <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="hover:text-accent">LinkedIn</a>
        </div>
      </div>

      {/* Nav */}
      <nav className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
        {/* Removed max-w-[1440px] mx-auto wrapper so the logo/links sit flush
            against the true left edge of the viewport. Subscribe stays pinned
            right via ml-auto on its own container below. */}
        <div className="flex items-center w-full">
          <Link to="/" className="px-6 py-4 border-r border-border flex-shrink-0">
            <span className="font-black text-2xl tracking-tighter uppercase">GEOFNC.</span>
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
          <div className="px-6 flex items-center gap-4 ml-auto flex-shrink-0">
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
