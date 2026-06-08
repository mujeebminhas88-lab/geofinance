import { createFileRoute } from "@tanstack/react-router";
import { PageShell, PageHero } from "@/components/PageShell";

export const Route = createFileRoute("/reviews")({
  head: () => ({
    meta: [
      { title: "Reviews — Geofinanced" },
      { name: "description", content: "Vetted reviews of hardware wallets, brokers, VPNs, second-passport services and privacy tooling." },
      { property: "og:title", content: "Reviews — Geofinanced" },
      { property: "og:description", content: "Vetted reviews of the financial sovereignty stack." },
    ],
  }),
  component: Page,
});

const reviews = [
  { name: "Hardware Wallet Showdown", cat: "Self-Custody", verdict: "Recommended: Cold-storage tier 1" },
  { name: "Top 5 Offshore Brokers", cat: "Brokerage", verdict: "Best for non-US residents" },
  { name: "VPN & Privacy Stack 2024", cat: "Privacy", verdict: "Mullvad still leads" },
  { name: "Second Passport Services", cat: "Mobility", verdict: "Compared across price + timeline" },
  { name: "Bullion Dealers, Compared", cat: "Hard Assets", verdict: "Spreads, vaulting, jurisdictions" },
  { name: "Multi-Currency Banks", cat: "Banking", verdict: "Non-CRS friendly options" },
];

function Page() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Resource"
        title="Reviews."
        intro="The sovereignty stack — tested, compared, and ranked. Honest verdicts on the tools we actually use."
      />
      <section className="px-6 md:px-16 py-16 max-w-[1440px] mx-auto">
        <ul className="divide-y divide-border border-y border-border">
          {reviews.map((r) => (
            <li key={r.name}>
              <a href="#" className="grid md:grid-cols-12 gap-6 py-8 group items-baseline">
                <span className="md:col-span-2 text-[10px] font-mono uppercase tracking-widest text-accent">{r.cat}</span>
                <h3 className="md:col-span-6 text-2xl font-bold uppercase tracking-tight group-hover:text-accent transition-colors">{r.name}</h3>
                <p className="md:col-span-4 text-sm text-muted-foreground">{r.verdict}</p>
              </a>
            </li>
          ))}
        </ul>
        <p className="mt-10 text-xs text-muted-foreground font-mono uppercase tracking-widest">
          Affiliate disclosure: reviews may contain affiliate links. Editorial independence is non-negotiable.
        </p>
      </section>
    </PageShell>
  );
}
