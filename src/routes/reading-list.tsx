import { createFileRoute } from "@tanstack/react-router";
import { PageShell, PageHero } from "@/components/PageShell";

export const Route = createFileRoute("/reading-list")({
  head: () => ({
    meta: [
      { title: "Reading List — Geofinanced" },
      { name: "description", content: "Books, essays and reports that shape the Geofinanced worldview. Curated, ranked, and reviewed." },
      { property: "og:title", content: "Reading List — Geofinanced" },
      { property: "og:description", content: "Books and essays that shape our worldview." },
    ],
  }),
  component: Page,
});

const books = [
  { title: "The Sovereign Individual", author: "Davidson & Rees-Mogg", cat: "Freedom" },
  { title: "The Fourth Turning", author: "Strauss & Howe", cat: "Cycles" },
  { title: "The Price of Tomorrow", author: "Jeff Booth", cat: "Money" },
  { title: "Lords of Easy Money", author: "Christopher Leonard", cat: "Macro" },
  { title: "The Bitcoin Standard", author: "Saifedean Ammous", cat: "Money" },
  { title: "The Great Devaluation", author: "Adam Baratta", cat: "Macro" },
  { title: "Disunited Nations", author: "Peter Zeihan", cat: "Geopolitics" },
  { title: "Principles for the New World Order", author: "Ray Dalio", cat: "Geopolitics" },
];

function Page() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Resource"
        title="The reading list."
        intro="What we read and re-read. No filler — only the books that materially changed how we look at the world."
      />
      <section className="px-6 md:px-16 py-16 max-w-[1440px] mx-auto grid md:grid-cols-2 gap-px bg-border border border-border">
        {books.map((b) => (
          <a key={b.title} href="#" className="bg-background p-8 hover:bg-secondary transition-colors group block">
            <span className="text-[10px] font-mono uppercase tracking-widest text-accent">{b.cat}</span>
            <h3 className="mt-3 text-2xl font-bold uppercase tracking-tight group-hover:text-accent transition-colors">{b.title}</h3>
            <p className="mt-2 text-sm text-muted-foreground">{b.author}</p>
          </a>
        ))}
      </section>
      <p className="px-6 md:px-16 pb-16 text-xs text-muted-foreground font-mono uppercase tracking-widest max-w-[1440px] mx-auto">
        Some links on this page are affiliate links. They help fund the newsletter at no cost to you.
      </p>
    </PageShell>
  );
}
