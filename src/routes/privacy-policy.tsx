import { createFileRoute } from "@tanstack/react-router";
import { PageShell, PageHero } from "@/components/PageShell";

export const Route = createFileRoute("/privacy-policy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy — Geofinanced" },
      { name: "description", content: "How Geofinanced collects, uses and protects your information." },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <PageShell>
      <PageHero eyebrow="Legal" title="Privacy Policy." intro="What we collect, why, and how to delete it." />
      <section className="px-6 md:px-16 py-16 max-w-3xl mx-auto space-y-8 text-muted-foreground leading-relaxed">
        <div>
          <h2 className="text-foreground font-black uppercase tracking-tight text-xl mb-3">1. Information we collect</h2>
          <p>Email address when you subscribe. Standard server logs (IP, user-agent) for security and abuse prevention. No third-party trackers beyond privacy-respecting analytics.</p>
        </div>
        <div>
          <h2 className="text-foreground font-black uppercase tracking-tight text-xl mb-3">2. How we use it</h2>
          <p>To send you the newsletter you subscribed to and operate the site. We do not sell or share your data with third parties.</p>
        </div>
        <div>
          <h2 className="text-foreground font-black uppercase tracking-tight text-xl mb-3">3. Your rights</h2>
          <p>You can unsubscribe from every email with one click. To request deletion of your data, email privacy@geofinanced.com.</p>
        </div>
        <div>
          <h2 className="text-foreground font-black uppercase tracking-tight text-xl mb-3">4. Cookies</h2>
          <p>We use minimal first-party cookies for session integrity. No advertising or cross-site tracking cookies.</p>
        </div>
        <p className="text-xs font-mono uppercase tracking-widest">Last updated: 2024</p>
      </section>
    </PageShell>
  );
}
