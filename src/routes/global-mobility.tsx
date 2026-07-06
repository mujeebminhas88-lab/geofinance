import { createFileRoute } from "@tanstack/react-router";
import { CategoryPage } from "@/components/CategoryPage";
import img from "@/assets/article-freedom.jpg";

export const Route = createFileRoute("/global-mobility")({
  head: () => ({
    meta: [
      { title: "Global Mobility — Geofinanced" },
      { name: "description", content: "Residency, citizenship, and operational freedom across jurisdictions." },
      { property: "og:title", content: "Global Mobility — Geofinanced" },
      { property: "og:description", content: "Residency, citizenship, and operational freedom across jurisdictions." },
      { property: "og:image", content: img },
    ],
  }),
  component: () => (
    <CategoryPage
      categorySlug="global mobility"
      categoryLabel="Global Mobility"
      description="Residency, citizenship, and operational freedom across jurisdictions."
    />
  ),
});
