import { createFileRoute } from "@tanstack/react-router";
import { PageShell, PageHero } from "@/components/PageShell";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Geofinanced" },
      { name: "description", content: "Geofinanced is an independent research letter at the intersection of geopolitics, capital and freedom." },
      { property: "og:title", content: "About — Geofinanced" },
      { property: "og:description", content: "An independent research letter at the intersection of geopolitics, capital and freedom." },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <PageShell>
      <PageHero
        eyebrow="About"
        title="Independent research. No house view to defend."
        intro="Geofinanced is a weekly intelligence letter at the intersection of geopolitics, capital markets and individual freedom."
      />
      <section className="px-6 md:px-16 py-16 max-w-3xl mx-auto prose-invert">
        <div className="space-y-8 text-base text-muted-foreground leading-relaxed">
          <p>We write for a generation that inherited a financial system built for a world that no longer exists. Inflation is structural. Capital is political. Privacy is opt-in. Sovereignty is a portfolio decision.</p>
          <p>Every issue is a tight, source-linked briefing. No tickers, no pumping, no advisory relationship. We hold positions in some of the assets we write about and disclose them when relevant.</p>
          <p>If you find a factual error, write us. If you disagree, even better — bring receipts.</p>
        </div>
        <div className="mt-16 grid grid-cols-2 gap-px bg-border border border-border">
          <div className="bg-background p-8">
            <span className="text-[10px] font-mono uppercase tracking-widest text-accent">Founded</span>
            <p className="mt-2 text-3xl font-black">2021</p>
          </div>
          <div className="bg-background p-8">
            <span className="text-[10px] font-mono uppercase tracking-widest text-accent">Readers</span>
            <p className="mt-2 text-3xl font-black">45,000+</p>
          </div>
          <div className="bg-background p-8">
            <span className="text-[10px] font-mono uppercase tracking-widest text-accent">Issues</span>
            <p className="mt-2 text-3xl font-black">142</p>
          </div>
          <div className="bg-background p-8">
            <span className="text-[10px] font-mono uppercase tracking-widest text-accent">Based</span>
            <p className="mt-2 text-3xl font-black">Global</p>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
