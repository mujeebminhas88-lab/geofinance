import { createFileRoute } from "@tanstack/react-router";
import { PageShell, PageHero } from "@/components/PageShell";

export const Route = createFileRoute("/reading-list")({
  head: () => ({
    meta: [
      { title: "Reading List — Geofinanced" },
      { name: "description", content: "A curated list of books, papers, and reports that shaped my thinking on cross-border operations, macro, and compliance." },
      { property: "og:title", content: "Reading List — Geofinanced" },
      { property: "og:description", content: "Books, papers, and reports on cross-border operations, macro, and compliance." },
    ],
  }),
  component: Page,
});


function Page() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Resource"
        title="Reading list."
        intro="A curated list of books, papers, and reports that shaped my thinking on cross-border operations, macro, and compliance. Coming soon."
      />
          </PageShell>
  );
}
