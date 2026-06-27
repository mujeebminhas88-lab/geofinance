import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect } from "react";

import appCss from "../styles.css?url";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Geofinanced — Finance for the New Iron Age" },
      { name: "description", content: "Contrarian intelligence at the intersection of geopolitics, investing, money, macro, and individual freedom." },
      { name: "author", content: "Geofinanced" },
      { property: "og:title", content: "Geofinanced — Finance for the New Iron Age" },
      { property: "og:description", content: "Contrarian intelligence at the intersection of geopolitics, investing, money, macro, and individual freedom." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" },
      { rel: "icon", type: "image/png", sizes: "32x32", href: "/favicon-32.png" },
      { rel: "icon", type: "image/png", sizes: "16x16", href: "/favicon-16.png" },
      { rel: "apple-touch-icon", sizes: "180x180", href: "/favicon-180.png" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;700;900&family=JetBrains+Mono:wght@400;700&display=swap" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        
        {/* LinkedIn Insight Tag No-JS Fallback Tracking Pixel */}
        <noscript>
          <img 
            height="1" 
            width="1" 
            style={{ display: "none" }} 
            alt="" 
            src="https://px.ads.linkedin.com/collect/?pid=10433601&fmt=gif" 
          />
        </noscript>

        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const router = useRouter();

  // Dynamic Analytics Tracker Effect for Single Page Apps
  useEffect(() => {
    const addScript = (id: string, src: string, attrs: Record<string, string> = {}) => {
      if (document.getElementById(id)) return;
      const script = document.createElement("script");
      script.id = id;
      script.async = true;
      script.src = src;
      Object.entries(attrs).forEach(([key, value]) => script.setAttribute(key, value));
      document.head.appendChild(script);
    };

    addScript("ga-gtag", "https://www.googletagmanager.com/gtag/js?id=G-GC2V4EP86J");
    (window as any).dataLayer = (window as any).dataLayer || [];
    (window as any).gtag = (window as any).gtag || function gtag(){(window as any).dataLayer.push(arguments)};
    (window as any).gtag("js", new Date());
    (window as any).gtag("config", "G-GC2V4EP86J", { send_page_view: false });

    addScript(
      "adsbygoogle-loader",
      "https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-3421920063637197",
      { crossorigin: "anonymous" }
    );

    (window as any)._linkedin_partner_id = "10433601";
    (window as any)._linkedin_data_partner_ids = (window as any)._linkedin_data_partner_ids || [];
    if (!(window as any)._linkedin_data_partner_ids.includes("10433601")) {
      (window as any)._linkedin_data_partner_ids.push("10433601");
    }
    (window as any).lintrk = (window as any).lintrk || function lintrk(a: unknown, b: unknown){((window as any).lintrk.q = (window as any).lintrk.q || []).push([a, b])};
    addScript("linkedin-insight", "https://snap.licdn.com/li.lms-analytics/insight.min.js");

    const unsubscribe = router.subscribe("onResolved", ({ toLocation }) => {
      if (typeof window !== "undefined" && (window as any).gtag) {
        (window as any).gtag("config", "G-GC2V4EP86J", {
          page_path: toLocation.pathname,
        });
      }
    });
    return () => unsubscribe();
  }, [router]);

  return (
    <QueryClientProvider client={queryClient}>
      <Outlet />
    </QueryClientProvider>
  );
}
