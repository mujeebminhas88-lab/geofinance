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
        title="Trade chokepoints, border policy shifts, and capital flows. What I watch from the field."
        intro="Notes on the frictions between empires — energy corridors, sanctions regimes, and the flows they redirect."
      />
      <section className="px-6 md:px-16 py-16 max-w-[1440px] mx-auto">
        <p className="text-sm text-muted-foreground font-mono uppercase tracking-widest">
          No articles published yet. Coming soon.
        </p>
      </section>
    </PageShell>
  );
}
