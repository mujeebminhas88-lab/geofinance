import { createFileRoute } from "@tanstack/react-router";
import { CategoryPage } from "@/components/CategoryPage";

export const Route = createFileRoute("/money-macro")({
  head: () => ({
    meta: [
      { title: "Money & Macro — Geofinanced" },
      { name: "description", content: "Monetary systems, sovereign debt, and the architecture of global capital flows." },
      { property: "og:title", content: "Money & Macro — Geofinanced" },
      { property: "og:description", content: "Monetary systems, sovereign debt, and the architecture of global capital flows." },
    ],
  }),
  component: () => (
    <CategoryPage
      categorySlug="money & macro"
      categoryLabel="Money & Macro"
      description="Monetary systems, sovereign debt, and the architecture of global capital flows."
    />
  ),
});
