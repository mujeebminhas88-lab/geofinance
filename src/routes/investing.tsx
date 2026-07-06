import { createFileRoute } from "@tanstack/react-router";
import { CategoryPage } from "@/components/CategoryPage";
import img from "@/assets/article-investing.jpg";

export const Route = createFileRoute("/investing")({
  head: () => ({
    meta: [
      { title: "Investing — Geofinanced" },
      { name: "description", content: "Concentrated, long-horizon allocation. Theses, not tickers." },
      { property: "og:title", content: "Investing — Geofinanced" },
      { property: "og:description", content: "Concentrated, long-horizon allocation. Theses, not tickers." },
      { property: "og:image", content: img },
    ],
  }),
  component: () => (
    <CategoryPage
      categorySlug="investing"
      categoryLabel="Investing"
      description="Positions held with a decade in mind — commodities, hard assets, and defensive plays for a multipolar world."
    />
  ),
});
