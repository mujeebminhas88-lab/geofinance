import { createFileRoute } from "@tanstack/react-router";
import { PageShell, PageHero } from "@/components/PageShell";

export const Route = createFileRoute("/offshore-guide")({
  head: () => ({
    meta: [
      { title: "Offshore Guide — Geofinanced" },
      { name: "description", content: "40+ jurisdictions reviewed for privacy, taxation, banking access and ease of residency. The definitive manual." },
      { property: "og:title", content: "Offshore Guide — Geofinanced" },
      { property: "og:description", content: "Jurisdictional intelligence for the modern nomad." },
    ],
  }),
  component: Page,
});

const jurisdictions = [
  { name: "UAE", tax: "0% personal", res: "60 days/yr", grade: "A" },
  { name: "Singapore", tax: "Territorial", res: "183 days", grade: "A" },
  { name: "Switzerland", tax: "Lump-sum", res: "Permit-based", grade: "A−" },
  { name: "Portugal", tax: "NHR (legacy)", res: "183 days", grade: "B+" },
  { name: "Panama", tax: "Territorial", res: "Friendly Nations Visa", grade: "B+" },
  { name: "Georgia", tax: "1% small biz", res: "365 visa-free", grade: "B" },
  { name: "Paraguay", tax: "Territorial", res: "Permanent in 90 days", grade: "B" },
  { name: "Malaysia", tax: "Territorial", res: "MM2H program", grade: "B" },
];

function Page() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Resource"
        title="The Offshore Jurisdictions Guide."
        intro="40+ territories reviewed across taxation, privacy, banking access and ease of residency. Updated quarterly."
      />
      <section className="px-6 md:px-16 py-16 max-w-[1440px] mx-auto">
        <div className="border border-border">
          <div className="grid grid-cols-12 gap-4 px-6 py-4 border-b border-border bg-secondary text-[10px] font-mono uppercase tracking-widest text-muted-foreground">
            <span className="col-span-4">Jurisdiction</span>
            <span className="col-span-3">Tax Regime</span>
            <span className="col-span-3">Residency</span>
            <span className="col-span-2 text-right">Grade</span>
          </div>
          {jurisdictions.map((j) => (
            <div key={j.name} className="grid grid-cols-12 gap-4 px-6 py-5 border-b border-border last:border-b-0 hover:bg-secondary transition-colors items-baseline">
              <span className="col-span-4 text-lg font-black uppercase tracking-tight">{j.name}</span>
              <span className="col-span-3 text-sm text-muted-foreground">{j.tax}</span>
              <span className="col-span-3 text-sm text-muted-foreground">{j.res}</span>
              <span className="col-span-2 text-right text-accent font-mono font-bold">{j.grade}</span>
            </div>
          ))}
        </div>
        <p className="mt-8 text-xs text-muted-foreground font-mono uppercase tracking-widest">
          Note: Some links on this page may be affiliate links. We only recommend services we use.
        </p>
      </section>
    </PageShell>
  );
}
