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
        title="Concentrated, long-horizon allocation. Theses, not tickers."
        intro="Positions held with a decade in mind — commodities, hard assets, and defensive plays for a multipolar world."
      />
      <section className="px-6 md:px-16 py-16 max-w-[1440px] mx-auto">
        <p className="text-sm text-muted-foreground font-mono uppercase tracking-widest">
          No articles published yet. Coming soon.
        </p>
      </section>
    </PageShell>
  );
}
