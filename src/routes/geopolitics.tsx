import { createFileRoute } from "@tanstack/react-router";
import { CategoryPage } from "@/components/CategoryPage";
import geoImg from "@/assets/article-geopolitics.jpg";

export const Route = createFileRoute("/geopolitics")({
  head: () => ({
    meta: [
      { title: "Geopolitics — Geofinanced" },
      { name: "description", content: "Field notes on power, borders, and the forces reshaping the global order." },
      { property: "og:title", content: "Geopolitics — Geofinanced" },
      { property: "og:description", content: "Field notes on power, borders, and the forces reshaping the global order." },
      { property: "og:image", content: geoImg },
    ],
  }),
  component: () => (
    <CategoryPage
      categorySlug="geopolitics"
      categoryLabel="Geopolitics"
      description="Field notes on power, borders, and the forces reshaping the global order."
    />
  ),
});
