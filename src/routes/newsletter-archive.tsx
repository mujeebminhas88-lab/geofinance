import { createFileRoute } from "@tanstack/react-router";
import { PageShell, PageHero } from "@/components/PageShell";
import { NewsletterSignup } from "@/components/NewsletterSignup";

export const Route = createFileRoute("/newsletter-archive")({
  head: () => ({
    meta: [
      { title: "Newsletter Archive — Geofinanced" },
      { name: "description", content: "The Geofinanced weekly briefing archive. Launching soon." },
      { property: "og:title", content: "Newsletter Archive — Geofinanced" },
      { property: "og:description", content: "The Geofinanced weekly briefing archive. Launching soon." },
    ],
  }),
  component: Page,
});


function Page() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Archive"
        title="Newsletter archive."
        intro="No newsletters published yet. Launching soon. Subscribe to be the first to receive them."
      />
      <section className="px-6 md:px-16 py-12 max-w-xl mx-auto">
        <NewsletterSignup />
      </section>
    </PageShell>
  );
}
