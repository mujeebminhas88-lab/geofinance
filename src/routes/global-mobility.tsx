import { createFileRoute } from "@tanstack/react-router";
import { PageShell, PageHero } from "@/components/PageShell";
import img from "@/assets/article-freedom.jpg";
export const Route = createFileRoute("/global-mobility")({
  head: () => ({
    meta: [
      { title: "Global Mobility — Geofinanced" },
      { name: "description", content: "Jurisdictional arbitrage, second residencies, and remote-work infrastructure. Practical optionality for cross-border operators." },
      { property: "og:title", content: "Global Mobility — Geofinanced" },
      { property: "og:description", content: "Jurisdictional arbitrage, second residencies, and remote-work infrastructure for cross-border operators." },
      { property: "og:image", content: img },
    ],
  }),
  component: Page,
});
function Page() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Section / Global Mobility"
        title="Jurisdictional arbitrage, second residencies, and remote-work infrastructure. Practical optionality for cross-border operators."
        intro="Notes on visas, residency pathways, and the operational stack for working across borders."
      />
      <section className="px-6 md:px-16 py-16 max-w-[1440px] mx-auto">
        <p className="text-sm text-muted-foreground font-mono uppercase tracking-widest">
          No articles published yet. Coming soon.
        </p>
      </section>
    </PageShell>
  );
}
