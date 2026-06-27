import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { PageShell } from "@/components/PageShell";
import { NewsletterSignup } from "@/components/NewsletterSignup";
import heroImg from "@/assets/hero.jpg";
import geopoliticsImg from "@/assets/article-geopolitics.jpg";
import investingImg from "@/assets/article-investing.jpg";
import freedomImg from "@/assets/article-freedom.jpg";
import { supabase } from "@/lib/supabase";
import type { HomepageSettings, BlogPost } from "@/lib/types";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Geofinanced — Finance for the New Iron Age" },
      { name: "description", content: "Contrarian intelligence on geopolitics, investing, money, macro and individual freedom. Weekly briefing." },
      { property: "og:title", content: "Geofinanced — Finance for the New Iron Age" },
      { property: "og:description", content: "Contrarian intelligence on geopolitics, investing, money, macro and individual freedom." },
      { property: "og:image", content: heroImg },
    ],
  }),
  component: Home,
});

const STATIC_CATEGORIES = [
  { n: "01", label: "Geopolitics", to: "/geopolitics" },
  { n: "02", label: "Investing", to: "/investing" },
  { n: "03", label: "Money & Macro", to: "/money-macro" },
  { n: "04", label: "Freedom", to: "/freedom" },
] as const;

const FALLBACK_ARTICLES = [
  { img: geopoliticsImg, tag: "Geopolitics", read: "12 min read", title: "The Semiconductor Fortress: Why the South China Sea still dictates your portfolio.", to: "/geopolitics" },
  { img: investingImg, tag: "Investing", read: "8 min read", title: "Sovereign Debt as a Weapon: The end of the dollar's uncontested reign.", to: "/investing" },
  { img: freedomImg, tag: "Freedom", read: "15 min read", title: "The Offshore Exit: Strategic relocation in an era of digital surveillance.", to: "/freedom" },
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
  const { data: latestPosts } = useLatestPosts()

  const headline = settings?.hero?.headline ?? "Finance for the New Iron Age."
  const tagline = settings?.hero?.tagline ?? "Navigating the intersection of sovereign wealth, geopolitical shifts, and the pursuit of total financial autonomy."
  // Always render the bundled hero image — settings override removed because stale/broken URLs in site_settings
  // were causing the hero to disappear. To restore CMS control later, re-add a validated URL field.
  const heroImage = heroImg
  const ctaText = settings?.hero?.cta_text ?? "Join Briefing"

  const hasBlogPosts = latestPosts && latestPosts.length > 0

  return (
    <PageShell>
      {/* Hero */}
      <section className="border-b border-border">
        <div className="grid md:grid-cols-12">
          <div className="md:col-span-7 p-8 md:p-16 border-r border-border flex flex-col justify-center animate-entry">
            <h1 className="text-6xl md:text-8xl font-black uppercase tracking-tighter leading-[0.9] mb-8">
              {headline.includes('New Iron Age') ? (
                <>Finance for the <span className="text-accent">New Iron Age.</span></>
              ) : headline}
            </h1>
            <p className="max-w-md text-lg text-muted-foreground mb-10 leading-relaxed">
              {tagline}
            </p>
            <NewsletterSignup />
            <p className="mt-4 text-[10px] font-mono uppercase tracking-widest text-muted-foreground">
              No spam. Unsubscribe anytime.
            </p>
          </div>
          <div className="md:col-span-5 relative">
            <img
              src={heroImage}
              alt="GeoFinance Pulse"
              width={896}
              height={1120}
              className="w-full h-full min-h-[500px] object-cover"
              onError={(e) => {
                const img = e.currentTarget;
                if (img.src !== heroImg) img.src = heroImg;
              }}
            />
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
              FALLBACK_ARTICLES.map((a) => (
                <Link to={a.to} key={a.title} className="group cursor-pointer">
                  <div className="aspect-video bg-secondary border border-border mb-6 overflow-hidden">
                    <img src={a.img} alt={a.title} loading="lazy" width={800} height={512} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                  </div>
                  <div className="flex gap-3 mb-3">
                    <span className="text-[10px] font-mono px-2 py-0.5 border border-accent text-accent uppercase">{a.tag}</span>
                    <span className="text-[10px] font-mono text-muted-foreground uppercase">{a.read}</span>
                  </div>
                  <h4 className="text-xl font-bold leading-tight group-hover:text-accent transition-colors">{a.title}</h4>
                </Link>
              ))
            )}
          </div>
        </div>
      </section>

      {/* Offshore Guide highlight */}
      <section className="bg-accent text-accent-foreground py-16 px-6">
        <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1">
            <span className="text-xs font-mono font-black border-b border-accent-foreground mb-4 inline-block uppercase">
              Premium Resource
            </span>
            <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tighter mb-6">
              The Offshore Jurisdictions Guide
            </h2>
            <p className="font-bold text-lg mb-8 leading-tight">
              40+ territories reviewed for privacy, taxation, and ease of residency. Our definitive manual for the modern nomad.
            </p>
            <Link to="/offshore-guide" className="inline-block bg-background text-foreground px-10 py-4 font-black uppercase text-sm tracking-widest hover:bg-foreground hover:text-background transition-colors">
              Access the Guide
            </Link>
          </div>
          <div className="w-48 h-64 bg-background border-4 border-background rotate-3 shadow-[20px_20px_0px_#000] grid place-items-center">
            <span className="text-[10px] font-mono text-accent uppercase tracking-widest">PDF · 84 pages</span>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
