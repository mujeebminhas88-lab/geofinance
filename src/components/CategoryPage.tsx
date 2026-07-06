import { Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { PageShell, PageHero } from "@/components/PageShell";
import { supabase } from "@/lib/supabase";
import type { BlogPost } from "@/lib/types";

type Props = {
  categorySlug: string;
  categoryLabel: string;
  description: string;
};

export function CategoryPage({ categorySlug, categoryLabel, description }: Props) {
  const { data: posts } = useQuery({
    queryKey: ["category-posts", categorySlug],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("blog_posts")
        .select("id, title, slug, excerpt, featured_image, category, read_time, published_at")
        .eq("status", "published")
        .ilike("category", categorySlug)
        .order("published_at", { ascending: false });
      if (error) return [];
      return (data ?? []) as Partial<BlogPost>[];
    },
    staleTime: 60 * 1000,
  });

  const hasPosts = posts && posts.length > 0;

  return (
    <PageShell>
      <PageHero
        eyebrow={`Section / ${categoryLabel}`}
        title={description}
        intro=""
      />
      <section className="px-6 md:px-16 py-16 max-w-[1440px] mx-auto">
        {hasPosts ? (
          <div className="grid md:grid-cols-3 gap-12">
            {posts!.map((post) => (
              <Link
                key={post.id}
                to="/$category/$slug"
                params={{ category: categorySlug, slug: post.slug! }}
                className="group cursor-pointer"
              >
                <div className="aspect-video bg-secondary border border-border mb-6 overflow-hidden">
                  {post.featured_image ? (
                    <img
                      src={post.featured_image}
                      alt={post.title}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-4xl font-black text-muted-foreground/30">
                      {post.title?.charAt(0)}
                    </div>
                  )}
                </div>
                <div className="flex gap-3 mb-3">
                  {post.category && (
                    <span className="text-[10px] font-mono px-2 py-0.5 border border-accent text-accent uppercase">
                      {post.category}
                    </span>
                  )}
                  {post.read_time && (
                    <span className="text-[10px] font-mono text-muted-foreground uppercase">
                      {post.read_time} min read
                    </span>
                  )}
                </div>
                <h4 className="text-xl font-bold leading-tight group-hover:text-accent transition-colors">
                  {post.title}
                </h4>
              </Link>
            ))}
          </div>
        ) : (
          <p className="text-sm text-muted-foreground font-mono uppercase tracking-widest">
            No articles published yet. Coming soon.
          </p>
        )}
      </section>
    </PageShell>
  );
}
