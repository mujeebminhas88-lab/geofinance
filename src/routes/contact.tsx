import { createFileRoute } from "@tanstack/react-router";
import { PageShell, PageHero } from "@/components/PageShell";
import { useState, type FormEvent } from "react";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Geofinanced" },
      { name: "description", content: "Get in touch with Geofinanced. Tips, corrections, partnerships." },
      { property: "og:title", content: "Contact — Geofinanced" },
      { property: "og:description", content: "Get in touch with Geofinanced." },
      ],
  }),
  component: Page,
});

function Page() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    const subject = encodeURIComponent(`Contact from ${name || "Geofinanced reader"}`);
    const body = encodeURIComponent(`From: ${name} <${email}>\n\n${message}`);
    window.location.href = `mailto:editor@geofinanced.com?subject=${subject}&body=${body}`;
    setSent(true);
  }
  
  return (
    <PageShell>
      <PageHero
        eyebrow="Contact"
        title="Tips, corrections, partnerships."
        intro="Use the form below or email editor@geofinanced.com directly."
      />
      <section className="px-6 md:px-16 py-16 max-w-2xl mx-auto">
        <form onSubmit={onSubmit} className="space-y-6">
          <div>
            <label className="block text-[10px] font-mono uppercase tracking-widest text-muted-foreground mb-2">Name</label>
            <input
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-secondary border border-border px-4 py-3 outline-none focus:border-accent text-sm"
            />
          </div>
          <div>
            <label className="block text-[10px] font-mono uppercase tracking-widest text-muted-foreground mb-2">Email</label>
            <input
              required
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-secondary border border-border px-4 py-3 outline-none focus:border-accent text-sm"
            />
          </div>
          <div>
            <label className="block text-[10px] font-mono uppercase tracking-widest text-muted-foreground mb-2">Message</label>
            <textarea
              required
              rows={6}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="w-full bg-secondary border border-border px-4 py-3 outline-none focus:border-accent text-sm resize-y"
            />
          </div>
          <button className="bg-accent text-accent-foreground px-10 py-4 font-black uppercase text-sm tracking-widest hover:bg-foreground hover:text-background transition-colors">
            {sent ? "Opening Your Mail App…" : "Send Message"}
          </button>
        </form>
        <p className="mt-10 text-sm text-muted-foreground leading-relaxed">
          Prefer email? Write directly to{" "}
          <a href="mailto:editor@geofinanced.com" className="text-accent">editor@geofinanced.com</a>.
          Response time: 24–48 hours.
        </p>
      </section>
    </PageShell>
  );
}
