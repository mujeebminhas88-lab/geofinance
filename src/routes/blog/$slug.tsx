import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useEffect, useRef } from "react";
import { PageShell } from "@/components/PageShell";
import { supabase } from "@/lib/supabase";

export const Route = createFileRoute("/blog/$slug")({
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

  const props = {
    ref,
    className,
    dangerouslySetInnerHTML: { __html: html },
  };

  return as === "article" ? <article {...(props as any)} /> : <div {...(props as any)} />;
}

function BlogPostComponent() {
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
        .maybeSingle();
      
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

  // Posts that contain a <style> block are fully custom, self-styled HTML
  // pages (built outside the editor, with their own design system, ticker,
  // tables, etc). These must render edge-to-edge, with NO Tailwind `prose`
  // classes and NO sidebar grid column — both of which fight a custom
  // page's own centering, width, and typography rules. Regular short-form
  // posts written in the plain editor keep the original prose + sidebar layout.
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
          <h1 className="text-4xl md:text-7xl font-black uppercase tracking-tighter leading-[0.95] max-w-4xl text-foreground">
            {post.title}
          </h1>
        </div>

        {/* Core Content Body Container */}
        <div className="max-w-[1440px] mx-auto grid md:grid-cols-12 gap-12 p-6 md:p-12">
          <div className="md:col-span-8">
            <TrustedHtml
              html={post.content ?? ""}
              className="prose prose-invert max-w-none font-mono text-sm leading-relaxed space-y-6
                         prose-p:text-muted-foreground prose-p:text-sm prose-p:leading-relaxed
                         prose-headings:text-foreground prose-headings:font-black prose-headings:uppercase prose-headings:tracking-tighter prose-headings:mt-12 prose-headings:mb-4
                         prose-h1:text-4xl prose-h1:border-b prose-h1:border-border prose-h1:pb-2
                         prose-h2:text-3xl prose-h2:text-accent
                         prose-h3:text-xl prose-h3:text-foreground
                         prose-strong:text-foreground prose-strong:font-black prose-strong:bg-muted/30 prose-strong:px-1
                         prose-em:text-accent prose-em:not-italic
                         prose-a:text-accent prose-a:underline hover:prose-a:text-foreground
                         prose-code:text-accent prose-code:bg-secondary/50 prose-code:px-1.5 prose-code:py-0.5 prose-code:border prose-code:border-border
                         prose-ul:list-square prose-ul:pl-6 prose-ol:list-decimal prose-ol:pl-6
                         prose-img:rounded-none prose-img:border prose-img:border-border prose-img:w-full prose-img:my-10"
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
                https://geofinanced.com{slug}
              </span>
            </div>
          </div>
        </div>
      </article>
    </PageShell>
  );
}
