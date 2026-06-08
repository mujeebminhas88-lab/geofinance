import { createFileRoute } from "@tanstack/react-router";
import { PageShell, PageHero } from "@/components/PageShell";
import img from "@/assets/article-freedom.jpg";

export const Route = createFileRoute("/freedom")({
  head: () => ({
    meta: [
      { title: "Freedom — Geofinanced" },
      { name: "description", content: "Practical strategies for digital sovereignty, jurisdictional arbitrage, second residencies, and personal optionality." },
      { property: "og:title", content: "Freedom — Geofinanced" },
      { property: "og:description", content: "Digital sovereignty, jurisdictional arbitrage, and personal optionality." },
      { property: "og:image", content: img },
    ],
  }),
  component: Page,
});

const posts = [
  { title: "The Offshore Exit", excerpt: "Strategic relocation in an era of digital surveillance.", read: "15 min" },
  { title: "Second Passports Compared", excerpt: "Tier-1 mobility vs. cost vs. time-to-citizenship.", read: "9 min" },
  { title: "Self-Custody, Properly", excerpt: "Inheritance, multi-sig, and the threat models nobody mentions.", read: "12 min" },
  { title: "The Five Flags Refresh", excerpt: "A 2024 update to a classic framework for personal sovereignty.", read: "10 min" },
];

function Page() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Section / Freedom"
        title="Optionality is the only alpha."
        intro="Jurisdictional arbitrage, self-custody, second residencies, and the operational stack of a sovereign individual."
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
