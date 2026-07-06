import { createFileRoute } from "@tanstack/react-router";
import { PageShell, PageHero } from "@/components/PageShell";

export const Route = createFileRoute("/advertise")({
  head: () => ({
    meta: [
      { title: "Advertise — Geofinanced" },
      { name: "description", content: "A growing audience of operations professionals, remote workers, and cross-border investors. Open to partnerships with aligned brands." },
      { property: "og:title", content: "Advertise — Geofinanced" },
     { property: "og:description", content: "Partnership opportunities with Geofinanced." },
    ],
  }),
  component: Page,
});

const placements = [
 { name: "Primary Sponsor", desc: "Top-of-newsletter placement. One sponsor per issue." },
  { name: "Classified", desc: "Short-form text placement in footer of newsletter." },
  { name: "Long-form Sponsored Brief", desc: "Custom-written, clearly labelled editorial." },
];

function Page() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Partnerships"
       title="Partner with Geofinanced."
        intro="A growing audience of operations professionals, remote workers, and cross-border investors. Currently 11 subscribers. Open to partnerships with aligned brands in fintech, compliance, and global mobility."
      />
      <section className="px-6 md:px-16 py-16 max-w-[1440px] mx-auto">
        <div className="grid md:grid-cols-3 gap-px bg-border border border-border mb-16">
          {placements.map((p) => (
           <div key={p.name} className="bg-background p-8 flex flex-col">
              <h3 className="text-xl font-black uppercase tracking-tight">{p.name}</h3>
              <p className="mt-3 text-sm text-muted-foreground leading-relaxed flex-1">{p.desc}</p>
              <a
                href="mailto:partners@geofinanced.com"
                className="mt-6 inline-block text-[10px] font-mono uppercase tracking-widest text-accent hover:text-foreground"
              >
                Inquire →
              </a>
            </div>
          ))}
        </div>
        <div className="border border-border p-10 max-w-2xl">
           <h3 className="text-2xl font-black uppercase tracking-tight mb-4">Get in touch</h3>
          <p className="text-muted-foreground">
            Email <a href="mailto:partners@geofinanced.com" className="text-accent">partners@geofinanced.com</a> for availability and rates.
          </p>
        </div>
      </section>
    </PageShell>
  );
}
