import { createFileRoute } from "@tanstack/react-router";
import { PageShell, PageHero } from "@/components/PageShell";

export const Route = createFileRoute("/money-macro")({
  head: () => ({
    meta: [
      { title: "Money & Macro — Geofinanced" },
      { name: "description", content: "Central bank balance sheets, liquidity plumbing, real rates, and the mechanics of fiat. No noise, just the signal." },
      { property: "og:title", content: "Money & Macro — Geofinanced" },
      { property: "og:description", content: "Central bank balance sheets, liquidity plumbing, and the mechanics of fiat." },
    ],
  }),
  component: Page,
});

const posts = [
  { title: "Reading the Reverse Repo", excerpt: "What the RRP balance tells you that CPI does not.", read: "6 min" },
  { title: "Real Rates Still Matter", excerpt: "The most underpriced variable in 2024 markets.", read: "8 min" },
  { title: "Eurodollar Plumbing 101", excerpt: "The offshore dollar system and why it sets the global cost of money.", read: "14 min" },
  { title: "CBDCs and the Optionality Tax", excerpt: "A primer on the rails being built — and the freedoms quietly priced in.", read: "11 min" },
];

function Page() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Section / Money & Macro"
        title="Liquidity, real rates, and balance sheets. Understanding the mechanics that move markets."
        intro="Central bank plumbing, eurodollar flows, and the variables that quietly price everything else."
      />
      <section className="px-6 md:px-16 py-16 max-w-[1440px] mx-auto">
        <p className="text-sm text-muted-foreground font-mono uppercase tracking-widest">
          No articles published yet. Coming soon.
        </p>
      </section>
    </PageShell>
  );
}
