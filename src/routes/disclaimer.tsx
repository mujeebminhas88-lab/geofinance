import { createFileRoute } from "@tanstack/react-router";
import { PageShell, PageHero } from "@/components/PageShell";

export const Route = createFileRoute("/disclaimer")({
  head: () => ({
    meta: [
      { title: "Disclaimer — Geofinanced" },
      { name: "description", content: "Editorial, investment and affiliate disclosures for Geofinanced." },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <PageShell>
      <PageHero eyebrow="Legal" title="Disclaimer." intro="What we are. What we are not." />
      <section className="px-6 md:px-16 py-16 max-w-3xl mx-auto space-y-8 text-muted-foreground leading-relaxed">
        <div>
          <h2 className="text-foreground font-black uppercase tracking-tight text-xl mb-3">Not financial advice</h2>
          <p>Geofinanced publishes editorial research and opinion. Nothing on this site or in the newsletter constitutes personalised financial, legal, tax or investment advice. Do your own research and consult a licensed professional before making any decision.</p>
        </div>
        <div>
          <h2 className="text-foreground font-black uppercase tracking-tight text-xl mb-3">Forward-looking statements</h2>
          <p>Our work contains opinions and forecasts that may turn out to be wrong. Past performance does not guarantee future results.</p>
        </div>
        <div>
          <h2 className="text-foreground font-black uppercase tracking-tight text-xl mb-3">Positions</h2>
          <p>The authors may hold positions in assets discussed. Material positions are disclosed inline. We do not accept payment in exchange for editorial coverage.</p>
        </div>
        <div>
          <h2 className="text-foreground font-black uppercase tracking-tight text-xl mb-3">Affiliate links</h2>
          <p>Some outbound links are affiliate links. They may earn us a commission at no extra cost to you. We only recommend services we have used and believe in.</p>
        </div>
      </section>
    </PageShell>
  );
}
