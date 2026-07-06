import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useEffect, useRef } from "react";
import { PageShell } from "@/components/PageShell";
import { supabase } from "@/lib/supabase";

export const Route = createFileRoute("/$category/$slug")({
  component: BlogPostComponent,
});

function TrustedHtml({ html, className, as = "div" }: { html: string; className?: string; as?: "article" | "div" }) {
  const ref = useRef<HTMLElement | HTMLDivElement>(null);
  useEffect(() => {
    const container = ref.current;
    if (!container) return;
    const scripts = Array.from(container.querySelectorAll("script"));
    scripts.forEach((oldScript) => {
      if (oldScript.dataset.gfExecuted === "true") return;
      const script = document.createElement("script");
      Array.from(oldScript.attributes).forEach((attr) => {
        if (attr.name !== "data-gf-executed") script.setAttribute(attr.name, attr.value);
      });
      script.dataset.gfExecuted = "true";
      script.text = oldScript.textContent || "";
      oldScript.replaceWith(script);
    });
  }, [html]);
  const props = { ref, className, dangerouslySetInnerHTML: { __html: html } };
  return as === "article" ? <article {...(props as any)} /> : <div {...(props as any)} />;
}

function BlogPostComponent() {
  const { slug } = Route.useParams();

  const { data: post, isLoading, error } = useQuery({
    queryKey: ["post", slug],
    queryFn: async () => {
      const { data, error } = await supabase.from("blog_posts").select("*").eq("slug", slug).maybeSingle();
      if (error) throw error;
      return data;
    },
  });

  if (isLoading) {
    return (
      <PageShell>
        <div className="min-h-screen flex items-center justify-center font-mono text-xs text-accent">● LOADING INTEL_</div>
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

  const isCustomHtmlPost = post.content?.includes("<style");

  if (isCustomHtmlPost) {
    return (
      <PageShell>
        <TrustedHtml
          as="article"
          html={post.content ?? ""}
          className="min-h-screen bg-background text-foreground selection:bg-accent selection:text-accent-foreground"
        />
      </PageShell>
    );
  }

  return (
    <PageShell>
      <article className="min-h-screen bg-background text-foreground">
        <div className="border-b border-border p-6 md:p-12 max-w-[1440px] mx-auto">
          <div className="flex gap-4 items-center mb-6">
            <span className="text-xs font-mono px-3 py-1 border border-accent text-accent uppercase tracking-wider">
              {post.category}
            </span>
            <span className="text-xs font-mono text-muted-foreground uppercase tracking-wider">
              {post.read_time || "10 min read"}
            </span>
          </div>
          <h1 className="text-4xl md:text-7xl font-black uppercase tracking-tighter leading-[0.95] max-w-4xl">
            {post.title}
          </h1>
        </div>
        <div className="max-w-[1440px] mx-auto grid md:grid-cols-12 gap-12 p-6 md:p-12">
          <div className="md:col-span-8">
            <TrustedHtml
              html={post.content ?? ""}
              className="prose prose-invert max-w-none font-mono text-sm leading-relaxed"
            />
          </div>
          <div className="md:col-span-4 border-t md:border-t-0 md:border-l border-border pt-8 md:pt-0 md:pl-8 space-y-6 font-mono text-xs">
            <div>
              <span className="text-muted-foreground block uppercase mb-1">Published</span>
              <span className="uppercase">{post.published_at ? new Date(post.published_at).toLocaleDateString() : "RECENT"}</span>
            </div>
            <div>
              <span className="text-muted-foreground block uppercase mb-1">Author</span>
              <span className="uppercase">GEOFNC RESEARCH</span>
            </div>
          </div>
        </div>
      </article>
    </PageShell>
  );
}
