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
        title="The plumbing behind the price."
        intro="Liquidity, real rates, balance sheets, eurodollars. Understanding the system that prices every asset you hold."
      />
      <section className="px-6 md:px-16 py-16 max-w-[1440px] mx-auto">
        <ul className="divide-y divide-border border-y border-border">
          {posts.map((p) => (
            <li key={p.title}>
              <a href="#" className="grid md:grid-cols-12 gap-6 py-8 group">
                <span className="md:col-span-2 text-[10px] font-mono uppercase tracking-widest text-muted-foreground self-start">{p.read} read</span>
                <h3 className="md:col-span-6 text-2xl font-bold uppercase tracking-tight group-hover:text-accent transition-colors">{p.title}</h3>
                <p className="md:col-span-4 text-sm text-muted-foreground leading-relaxed">{p.excerpt}</p>
              </a>
            </li>
          ))}
        </ul>
      </section>
    </PageShell>
  );
}
