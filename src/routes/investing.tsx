import { createFileRoute } from "@tanstack/react-router";
import { PageShell, PageHero } from "@/components/PageShell";
import img from "@/assets/article-investing.jpg";

export const Route = createFileRoute("/investing")({
  head: () => ({
    meta: [
      { title: "Investing — Geofinanced" },
      { name: "description", content: "Asymmetric bets in commodities, equities, hard assets, and defensive plays. Long-horizon allocation for a multipolar world." },
      { property: "og:title", content: "Investing — Geofinanced" },
      { property: "og:description", content: "Asymmetric bets in commodities, equities, hard assets, and defensive plays." },
      { property: "og:image", content: img },
    ],
  }),
  component: Page,
});

const posts = [
  { title: "Sovereign Debt as a Weapon", excerpt: "The end of the dollar's uncontested reign — and the trades that hedge it.", read: "8 min" },
  { title: "The Commodity Decade", excerpt: "Why hard assets outperform when monetary trust erodes.", read: "11 min" },
  { title: "Gold, Bitcoin, Land", excerpt: "Three reserve assets — three risk profiles. A blended sleeve.", read: "9 min" },
  { title: "Private Credit's Quiet Boom", excerpt: "Where mid-market capital is fleeing public markets.", read: "10 min" },
];

function Page() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Section / Investing"
        title="Asymmetric bets for a multipolar world."
        intro="Concentrated, contrarian, long-horizon allocation. We publish theses, not tickers."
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
