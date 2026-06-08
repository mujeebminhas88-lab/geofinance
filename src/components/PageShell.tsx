import type { ReactNode } from "react";
import { SiteHeader } from "./SiteHeader";
import { SiteFooter } from "./SiteFooter";

export function PageShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-accent selection:text-accent-foreground">
      <SiteHeader />
      <main>{children}</main>
      <SiteFooter />
    </div>
  );
}

export function PageHero({
  eyebrow,
  title,
  intro,
}: {
  eyebrow: string;
  title: string;
  intro: string;
}) {
  return (
    <section className="border-b border-border px-6 md:px-16 py-20 md:py-28 animate-entry">
      <div className="max-w-[1440px] mx-auto">
        <span className="text-[10px] font-mono uppercase tracking-widest text-accent">{eyebrow}</span>
        <h1 className="mt-6 text-5xl md:text-7xl font-black uppercase tracking-tighter leading-[0.9] max-w-4xl">
          {title}
        </h1>
        <p className="mt-8 max-w-2xl text-lg text-muted-foreground leading-relaxed">{intro}</p>
      </div>
    </section>
  );
}
