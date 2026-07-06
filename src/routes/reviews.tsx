import { createFileRoute } from "@tanstack/react-router";
import { PageShell, PageHero } from "@/components/PageShell";

export const Route = createFileRoute("/reviews")({
  head: () => ({
    meta: [
      { title: "Reviews — Geofinanced" },
      { name: "description", content: "Reviews will be added once we have genuine reader feedback." },
      { property: "og:title", content: "Reviews — Geofinanced" },
      { property: "og:description", content: "Reviews will be added once we have genuine reader feedback." },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Resource"
        title="Reviews."
        intro="Reviews will be added once we have genuine reader feedback. No fake testimonials."
      />
      
    </PageShell>
  );
}
