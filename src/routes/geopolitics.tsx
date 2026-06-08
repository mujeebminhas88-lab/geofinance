import { createFileRoute } from "@tanstack/react-router";
import { PageShell, PageHero } from "@/components/PageShell";
import geoImg from "@/assets/article-geopolitics.jpg";

export const Route = createFileRoute("/geopolitics")({
  head: () => ({
    meta: [
      { title: "Geopolitics — Geofinanced" },
      { name: "description", content: "Mapping the frictions between the rising East and the institutional West. Sovereign moves, trade chokepoints, and capital flows." },
      { property: "og:title", content: "Geopolitics — Geofinanced" },
      { property: "og:description", content: "Mapping the frictions between the rising East and the institutional West." },
      { property: "og:image", content: geoImg },
    ],
  }),
  component: GeopoliticsPage,
});

const posts = [
  { title: "The Semiconductor Fortress", excerpt: "Why the South China Sea still dictates your portfolio.", read: "12 min" },
  { title: "BRICS+ and the Settlement Stack", excerpt: "Bilateral trade rails replacing SWIFT — what gets repriced.", read: "9 min" },
  { title: "Red Sea Reroutes", excerpt: "How shipping detours quietly compound into a global cost shock.", read: "7 min" },
  { title: "Sanctions as Software", excerpt: "Treasury's OFAC stack is now an operating system. Read the source.", read: "10 min" },
];

function GeopoliticsPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Section / Geopolitics"
        title="Mapping the frictions between empires."
        intro="Sovereign moves, trade chokepoints, energy corridors and capital flows. The frame for everything else we cover."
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
