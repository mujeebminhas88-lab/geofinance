import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useEffect } from "react";
import { PageShell } from "@/components/PageShell";
import { supabase } from "@/lib/supabase";

export const Route = createFileRoute("/blog/$slug")({
  component: BlogRedirect,
});

function categoryToSlug(cat: string): string {
  const c = (cat ?? "").trim().toLowerCase();
  if (c === "money & macro") return "money-macro";
  if (c === "global mobility") return "global-mobility";
  return c || "geopolitics";
}

function BlogRedirect() {
  const { slug } = Route.useParams();
  const navigate = useNavigate();

  const { data: post } = useQuery({
    queryKey: ["post-redirect", slug],
    queryFn: async () => {
      const { data } = await supabase.from("blog_posts").select("category, slug").eq("slug", slug).maybeSingle();
      return data;
    },
  });

  useEffect(() => {
    if (post?.slug) {
      navigate({
        to: "/$category/$slug",
        params: { category: categoryToSlug(post.category ?? ""), slug: post.slug },
        replace: true,
      });
    }
  }, [post, navigate]);

  return (
    <PageShell>
      <div className="min-h-screen flex items-center justify-center font-mono text-xs text-accent">● REDIRECTING_</div>
    </PageShell>
  );
}
