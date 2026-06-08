import { createFileRoute } from "@tanstack/react-router";
import { PageShell, PageHero } from "@/components/PageShell";

export const Route = createFileRoute("/advertise")({
  head: () => ({
    meta: [
      { title: "Advertise — Geofinanced" },
      { name: "description", content: "Reach 45,000+ readers focused on finance, geopolitics, investing and individual sovereignty." },
      { property: "og:title", content: "Advertise — Geofinanced" },
      { property: "og:description", content: "Reach 45,000+ engaged readers in finance and geopolitics." },
    ],
  }),
  component: Page,
});

const placements = [
  { name: "Primary Sponsor", desc: "Top-of-newsletter placement. One sponsor per issue.", price: "Inquire" },
  { name: "Classified", desc: "Short-form text placement in footer of newsletter.", price: "Inquire" },
  { name: "Long-form Sponsored Brief", desc: "Custom-written, clearly labelled editorial.", price: "Inquire" },
];

function Page() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Partnerships"
        title="Reach 45,000+ allocators, founders, and free thinkers."
        intro="Geofinanced readers run capital, build companies, and make jurisdiction decisions. Reach them with editorial-grade placements."
      />
      <section className="px-6 md:px-16 py-16 max-w-[1440px] mx-auto">
        <div className="grid md:grid-cols-3 gap-px bg-border border border-border mb-16">
          {placements.map((p) => (
            <div key={p.name} className="bg-background p-8">
              <h3 className="text-xl font-black uppercase tracking-tight">{p.name}</h3>
              <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{p.desc}</p>
              <p className="mt-6 text-[10px] font-mono uppercase tracking-widest text-accent">{p.price}</p>
            </div>
          ))}
        </div>
        <div className="border border-border p-10 max-w-2xl">
          <h3 className="text-2xl font-black uppercase tracking-tight mb-4">Media kit</h3>
          <p className="text-muted-foreground mb-6">Email <span className="text-accent">partners@geofinanced.com</span> for the full media kit, audience demographics, and current availability.</p>
          <a href="mailto:partners@geofinanced.com" className="inline-block bg-accent text-accent-foreground px-8 py-3 font-black uppercase text-xs tracking-widest hover:bg-foreground hover:text-background transition-colors">
            Request Media Kit
          </a>
        </div>
      </section>
    </PageShell>
  );
}
