import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { PageShell } from "@/components/PageShell";
import { supabase } from "@/lib/supabase";

export const Route = createFileRoute("/blog/$slug")({
  component: BlogPostComponent,
});

function BlogPostComponent() {
  // Fixes the TanStack route extraction method for split-file routers
  const params = Route.useParams() as { slug: string };
  const slug = params.slug;

  const { data: post, isLoading, error } = useQuery({
    queryKey: ["post", slug],
    queryFn: async () => {
      if (!slug) throw new Error("Missing entry slug parameter");
      const { data, error } = await supabase
        .from("blog_posts")
        .select("*")
        .eq("slug", slug)
        .maybeSingle(); // Prevents throwing hard unhandled errors if record is missing
      
      if (error) throw error;
      return data;
    },
  });

  if (isLoading) {
    return (
      <PageShell>
        <div className="min-h-screen flex items-center justify-center font-mono text-xs text-accent">
          ● LOADING INTEL_
        </div>
      </PageShell>
    );
  }

  if (error || !post) {
    return (
      <PageShell>
        <div className="min-h-screen flex items-center justify-center font-mono text-xs text-red-500">
          404 — INTEL RECORD PATH NOT DEPLOYED [SLUG: {slug || "NONE"}]
        </div>
      </PageShell>
    );
  }

  return (
    <PageShell>
      <article className="min-h-screen bg-background text-foreground selection:bg-accent selection:text-accent-foreground">
        {/* Post Metadata Header */}
        <div className="border-b border-border p-6 md:p-12 max-w-[1440px] mx-auto">
          <div className="flex gap-4 items-center mb-6">
            <span className="text-xs font-mono px-3 py-1 border border-accent text-accent uppercase tracking-wider">
              {post.category}
            </span>
            <span className="text-xs font-mono text-muted-foreground uppercase tracking-wider">
              {post.read_time || "10 min read"}
            </span>
          </div>
          <h1 className="text-4xl md:text-6xl font-black uppercase tracking-tighter leading-tight max-w-4xl">
            {post.title}
          </h1>
        </div>

        {/* Core Content Body Container */}
        <div className="max-w-[1440px] mx-auto grid md:grid-cols-12 gap-12 p-6 md:p-12">
          <div className="md:col-span-8">
            <div 
              className="prose prose-invert max-w-none font-mono text-sm leading-relaxed space-y-6 
                         prose-headings:uppercase prose-headings:font-black prose-headings:tracking-tight
                         prose-h1:text-3xl prose-h2:text-2xl prose-h3:text-xl
                         prose-p:text-muted-foreground prose-a:text-accent hover:prose-a:underline
                         prose-strong:text-foreground prose-code:text-accent
                         prose-img:rounded-none prose-img:border prose-img:border-border prose-img:w-full prose-img:my-8"
              dangerouslySetInnerHTML={{ __html: post.content }} 
            />
          </div>

          {/* Sidebar Metrics Row */}
          <div className="md:col-span-4 border-t md:border-t-0 md:border-l border-border pt-8 md:pt-0 md:pl-8 space-y-6 font-mono text-xs">
            <div>
              <span className="text-muted-foreground block uppercase mb-1">Published</span>
              <span className="text-foreground uppercase">
                {post.published_at ? new Date(post.published_at).toLocaleDateString() : "RECENT"}
              </span>
            </div>
            <div>
              <span className="text-muted-foreground block uppercase mb-1">Author</span>
              <span className="text-foreground uppercase">GEOFNC RESEARCH</span>
            </div>
            <div>
              <span className="text-muted-foreground block uppercase mb-1">Source Link</span>
              <span className="text-accent underline break-all">
                https://www.geofinanced.com/blog/{slug}
              </span>
            </div>
          </div>
        </div>
      </article>
    </PageShell>
  );
}
