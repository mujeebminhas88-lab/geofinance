import { createFileRoute } from "@tanstack/react-router";
import { PageShell, PageHero } from "@/components/PageShell";
import { useState, type FormEvent } from "react";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Geofinanced" },
      { name: "description", content: "Get in touch with the Geofinanced editorial team. Tips, corrections, partnerships." },
      { property: "og:title", content: "Contact — Geofinanced" },
      { property: "og:description", content: "Get in touch with our editorial team." },
    ],
  }),
  component: Page,
});

function Page() {
  const [sent, setSent] = useState(false);
  return (
    <PageShell>
      <PageHero
        eyebrow="Contact"
        title="Tips, corrections, partnerships."
        intro="Use the form below or email editor@geofinanced.com. We read everything; we reply to what we can."
      />
      <section className="px-6 md:px-16 py-16 max-w-2xl mx-auto">
        <form
          onSubmit={(e: FormEvent) => { e.preventDefault(); setSent(true); }}
          className="space-y-6"
        >
          <div>
            <label className="block text-[10px] font-mono uppercase tracking-widest text-muted-foreground mb-2">Name</label>
            <input required className="w-full bg-secondary border border-border px-4 py-3 outline-none focus:border-accent text-sm" />
          </div>
          <div>
            <label className="block text-[10px] font-mono uppercase tracking-widest text-muted-foreground mb-2">Email</label>
            <input required type="email" className="w-full bg-secondary border border-border px-4 py-3 outline-none focus:border-accent text-sm" />
          </div>
          <div>
            <label className="block text-[10px] font-mono uppercase tracking-widest text-muted-foreground mb-2">Message</label>
            <textarea required rows={6} className="w-full bg-secondary border border-border px-4 py-3 outline-none focus:border-accent text-sm resize-y" />
          </div>
          <button className="bg-accent text-accent-foreground px-10 py-4 font-black uppercase text-sm tracking-widest hover:bg-foreground hover:text-background transition-colors">
            {sent ? "Sent" : "Send Message"}
          </button>
        </form>
      </section>
    </PageShell>
  );
}
