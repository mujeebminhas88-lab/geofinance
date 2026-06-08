import { createFileRoute } from "@tanstack/react-router";
import { PageShell, PageHero } from "@/components/PageShell";
import { NewsletterSignup } from "@/components/NewsletterSignup";

export const Route = createFileRoute("/newsletter-archive")({
  head: () => ({
    meta: [
      { title: "Newsletter Archive — Geofinanced" },
      { name: "description", content: "Every issue of the Geofinanced weekly briefing. Geopolitics, investing, money & macro, freedom." },
      { property: "og:title", content: "Newsletter Archive — Geofinanced" },
      { property: "og:description", content: "Every issue of the Geofinanced weekly briefing." },
    ],
  }),
  component: Page,
});

const issues = [
  { n: 42, date: "Apr 28, 2024", title: "The Silk Road 2.0 and the Gold Standard" },
  { n: 41, date: "Apr 21, 2024", title: "Why Real Interest Rates Still Matter" },
  { n: 40, date: "Apr 14, 2024", title: "Yen Carry, Unwound — A Macro Postmortem" },
  { n: 39, date: "Apr 07, 2024", title: "Saudi Aramco, BRICS+ and the Petro-Rupee" },
  { n: 38, date: "Mar 31, 2024", title: "The Quiet Repricing of Sovereign Debt" },
  { n: 37, date: "Mar 24, 2024", title: "Five Flags for a Multipolar Decade" },
  { n: 36, date: "Mar 17, 2024", title: "Copper is the New Oil" },
  { n: 35, date: "Mar 10, 2024", title: "The Offshore Banking Renaissance" },
];

function Page() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Archive"
        title="Every issue. Every signal."
        intro="The complete back-catalogue of the Geofinanced weekly briefing. Read freely, then subscribe to get the next one."
      />
      <section className="px-6 md:px-16 py-12 max-w-[1440px] mx-auto">
        <div className="max-w-xl mb-16">
          <NewsletterSignup />
        </div>
        <ul className="divide-y divide-border border-y border-border">
          {issues.map((i) => (
            <li key={i.n}>
              <a href="#" className="grid md:grid-cols-12 gap-6 py-8 items-baseline group">
                <span className="md:col-span-1 text-[10px] font-mono uppercase tracking-widest text-accent">#{String(i.n).padStart(3, "0")}</span>
                <span className="md:col-span-2 text-[10px] font-mono uppercase tracking-widest text-muted-foreground">{i.date}</span>
                <h3 className="md:col-span-9 text-2xl font-bold uppercase tracking-tight group-hover:text-accent transition-colors">{i.title}</h3>
              </a>
            </li>
          ))}
        </ul>
      </section>
    </PageShell>
  );
}
