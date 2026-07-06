import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useState, type FormEvent } from "react";
import { PageShell } from "@/components/PageShell";
import { NewsletterSignup } from "@/components/NewsletterSignup";
import heroImg from "@/assets/hero-port.jpg";
import { supabase } from "@/lib/supabase";
import type { HomepageSettings, BlogPost } from "@/lib/types";
function categoryToSlug(cat: string): string {
  const c = cat.trim().toLowerCase();
  if (c === "money & macro" || c === "money-macro") return "money-macro";
  if (c === "global mobility" || c === "global-mobility") return "global-mobility";
  return c; // "investing", "geopolitics"
}

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
     { title: "Geofinanced — Cross-Border Finance & Macro Intelligence" },
      { name: "description", content: "Fifteen years of operations across Australia, Canada, and the Middle East. Notes on geopolitics, investing, and global mobility. No gurus. No AI hype." },
      { property: "og:title", content: "Geofinanced — Cross-Border Finance & Macro Intelligence" },
      { property: "og:description", content: "Fifteen years of operations across Australia, Canada, and the Middle East. Notes on geopolitics, investing, and global mobility. No gurus. No AI hype." },
      { property: "og:image", content: heroImg },
    ],
  }),
  component: Home,
});

const STATIC_CATEGORIES = [
  { n: "01", label: "Geopolitics", to: "/geopolitics" },
  { n: "02", label: "Investing", to: "/investing" },
  { n: "03", label: "Money & Macro", to: "/money-macro" },
  { n: "04", label: "Global Mobility", to: "/global-mobility" },
] as const;

function useHomepageSettings() {
  return useQuery({
    queryKey: ['homepage-settings'],
    queryFn: async () => {
      const { data, error } = await supabase.from('site_settings').select('value').eq('key', 'homepage').maybeSingle()
      if (error) return null
      return (data?.value as HomepageSettings | undefined) ?? null
    },
    staleTime: 60 * 1000,
  })
}

function useLatestPosts() {
  return useQuery({
    queryKey: ['homepage-posts'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('blog_posts')
        .select('id, title, slug, excerpt, featured_image, category, read_time, published_at')
        .eq('status', 'published')
        .order('published_at', { ascending: false })
        .limit(3)
      if (error) return []
      return (data ?? []) as Partial<BlogPost>[]
    },
    staleTime: 60 * 1000,
  })
}

function Home() {
  const { data: settings } = useHomepageSettings()
  console.log("Homepage settings:", JSON.stringify(settings, null, 2));
  const { data: latestPosts } = useLatestPosts()

const headline =
    settings?.hero?.headline ?? "Cross-Border Finance & Macro Intelligence"
const tagline =
    settings?.hero?.tagline ??
    "Fifteen years of operations across Australia, Canada, and the Middle East. Distilled into notes on geopolitics, investing, and global mobility. No gurus. No AI hype."
  // Always render the bundled hero image — settings override removed because stale/broken URLs in site_settings
  // were causing the hero to disappear. To restore CMS control later, re-add a validated URL field.
  const heroImage = heroImg
  const ctaText = settings?.hero?.cta_text ?? "Join Briefing"

  const hasBlogPosts = latestPosts && latestPosts.length > 0

  return (
    <PageShell>
      {/* Hero */}
      <section className="border-b border-border min-h-[80vh]">
        <div className="grid md:grid-cols-12">
          <div className="md:col-span-7 p-10 md:px-20 md:py-24 border-r border-border flex flex-col justify-center animate-entry">
            <h1 className="text-5xl md:text-7xl font-black uppercase tracking-tighter leading-[0.92] mb-8 max-w-4xl">
              {headline}
            </h1>
            <p className="max-w-md text-lg text-muted-foreground mb-10 leading-relaxed">
              {tagline}
            </p>
            
            <NewsletterSignup />
            <p className="mt-4 text-[10px] font-mono uppercase tracking-widest text-muted-foreground">
              No spam. Unsubscribe anytime.
            </p>
          </div>
         <div className="md:col-span-5 relative overflow-hidden">
  <img
    src={heroImage}
    alt="Global shipping and trade"
    width={1672}
    height={941}
    className="absolute inset-0 w-full h-full object-cover object-[78%_center]"
    onError={(e) => {
      const img = e.currentTarget;
      if (img.src !== heroImg) img.src = heroImg;
    }}
  />

  <div className="absolute inset-0 bg-gradient-to-r from-background/10 to-transparent" />
</div>
        </div>
      </section>

      {/* Categories */}
      <section className="grid grid-cols-2 md:grid-cols-4 border-b border-border">
        {STATIC_CATEGORIES.map((c, i) => (
          <Link
            key={c.label}
            to={c.to}
            className={`group p-8 hover:bg-accent transition-all duration-300 ${i < STATIC_CATEGORIES.length - 1 ? "border-r border-border" : ""}`}
          >
            <span className="block text-[10px] font-mono text-muted-foreground group-hover:text-accent-foreground mb-4">
              {c.n} / 04
            </span>
            <h3 className="text-xl font-black uppercase group-hover:text-accent-foreground">
              {c.label}
            </h3>
          </Link>
        ))}
      </section>

      {/* Latest */}
      <section className="p-6 md:p-12 border-b border-border">
        <div className="max-w-[1440px] mx-auto">
          <div className="flex justify-between items-end mb-8">
            <h2 className="text-3xl font-black uppercase italic tracking-tighter">Latest Intelligence</h2>
            <Link to={hasBlogPosts ? "/blog" : "/newsletter-archive"} className="text-[10px] font-mono uppercase text-accent underline underline-offset-4">
              View Full Archive
            </Link>
          </div>
          <div className="grid md:grid-cols-3 gap-12">
            {hasBlogPosts ? (
              latestPosts!.map((post) => (
                <Link to="/blog/$slug" params={{ slug: post.slug! }} key={post.id} className="group cursor-pointer">
                  <div className="aspect-video bg-secondary border border-border mb-6 overflow-hidden">
                    {post.featured_image ? (
                      <img src={post.featured_image} alt={post.title} loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-4xl font-black text-muted-foreground/30">
                        {post.title?.charAt(0)}
                      </div>
                    )}
                  </div>
                  <div className="flex gap-3 mb-3">
                    {post.category && <span className="text-[10px] font-mono px-2 py-0.5 border border-accent text-accent uppercase">{post.category}</span>}
                    {post.read_time && <span className="text-[10px] font-mono text-muted-foreground uppercase">{post.read_time} min read</span>}
                  </div>
                  <h4 className="text-xl font-bold leading-tight group-hover:text-accent transition-colors">{post.title}</h4>
                </Link>
              ))
            ) : (
              <div className="md:col-span-3 py-12 text-center font-mono text-xs text-muted-foreground uppercase tracking-widest">
               No articles published yet. Six drafts in the editor.
              </div>
      
            )}
          </div>
        </div>
      </section>

    {/* Escape Hatch Guide — MailerLite signup */}
      <EscapeHatchSignup />
      
    </PageShell>
  );
}

function EscapeHatchSignup() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (!email || loading) return;
    setLoading(true);
    setError("");
    try {
      const formData = new FormData();
      formData.append("fields[email]", email);
      formData.append("ml-submit", "1");
      formData.append("anticsrf", "true");
      await fetch(
        "https://assets.mailerlite.com/jsonp/2381757/forms/191438892206917354/subscribe",
        { method: "POST", body: formData, mode: "no-cors" }
      );
      setSubmitted(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  }
  return (
    <section style={{ backgroundColor: "#14181F" }} className="py-20 px-6 text-white">
      <div className="max-w-3xl mx-auto text-center">
        <span className="text-[10px] font-mono uppercase tracking-widest text-white/60 mb-6 inline-block">
          Free Research Guide
        </span>
        <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tighter mb-6 text-white">
          The 2026 Escape Hatch
        </h2>
        <p className="text-lg text-white/80 mb-10 max-w-xl mx-auto leading-relaxed">
          A short research guide on jurisdictions, residency options, and capital mobility for the year ahead. Delivered to your inbox.
        </p>
        {submitted ? (
          <div className="inline-block border border-white/20 px-8 py-5 text-sm font-mono uppercase tracking-widest text-white">
            Check your inbox — your guide is on its way.
          </div>
        ) : (
          <form onSubmit={onSubmit} className="flex flex-col sm:flex-row gap-3 max-w-xl mx-auto">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@email.com"
              disabled={loading}
              className="flex-1 bg-transparent border border-white/30 text-white placeholder-white/40 px-5 py-4 text-sm font-mono outline-none focus:border-white disabled:opacity-60"
            />
            <button
              type="submit"
              disabled={loading}
              style={{ backgroundColor: "#2EE67A", color: "#14181F" }}
              className="px-8 py-4 font-black uppercase text-sm tracking-widest hover:opacity-90 transition-opacity disabled:opacity-60"
            >
              {loading ? "Sending..." : "Send Me the Guide"}
            </button>
          </form>
        )}
        {error && <p className="text-red-400 text-xs mt-3 font-mono">{error}</p>}
      </div>
    </section>
  );
}

