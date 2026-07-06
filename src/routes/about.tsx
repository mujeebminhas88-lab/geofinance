import { createFileRoute } from "@tanstack/react-router";
import { PageShell, PageHero } from "@/components/PageShell";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Geofinanced" },
     { name: "description", content: "Geofinanced is an independent research letter at the intersection of geopolitics, capital markets, and global mobility." },
      { property: "og:title", content: "About — Geofinanced" },
      { property: "og:description", content: "An independent research letter at the intersection of geopolitics, capital markets, and global mobility." },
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
       intro="Geofinanced is a weekly intelligence letter at the intersection of geopolitics, capital markets, and global mobility."
      />
      <section className="px-6 md:px-16 py-16 max-w-3xl mx-auto prose-invert">
        <div className="space-y-8 text-base text-muted-foreground leading-relaxed">
         <p>
            Geofinanced is a weekly intelligence letter at the intersection of geopolitics, capital markets, and global mobility.
          </p>
          <p>
            Written by Mujeeb Ur Rehman, an operations professional with 15+ years across Australian logistics, Canadian mortgage compliance, and Middle East contracting.
          </p>
          <p>
            We publish source-linked briefings. No tickers, no pumping, no advisory relationship.
          </p>
          <p>
            If you find a factual error, write us at <a href="mailto:editor@geofinanced.com" className="text-accent">editor@geofinanced.com</a>. If you disagree, bring receipts.
          </p>
        </div>
        <div className="mt-16 grid grid-cols-2 gap-px bg-border border border-border">
          <div className="bg-background p-8">
            <span className="text-[10px] font-mono uppercase tracking-widest text-accent">Founded</span>
            <p className="mt-2 text-3xl font-black">2026</p>
          </div>
          <div className="bg-background p-8">
            <span className="text-[10px] font-mono uppercase tracking-widest text-accent">Subscribers</span>
            <p className="mt-2 text-3xl font-black">11</p>
          </div>
          <div className="bg-background p-8">
            <span className="text-[10px] font-mono uppercase tracking-widest text-accent">Issues Published</span>
            <p className="mt-2 text-3xl font-black">0</p>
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
