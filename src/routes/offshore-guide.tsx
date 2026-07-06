import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { PageShell } from "@/components/PageShell";
export const Route = createFileRoute("/offshore-guide")({
  head: () => ({
    meta: [
      { title: "The 2026 Escape Hatch — Geofinanced" },
      { name: "description", content: "A practical comparison of digital nomad visas, tax systems, and residency pathways. Delivered to your inbox." },
      { property: "og:title", content: "The 2026 Escape Hatch — Geofinanced" },
      { property: "og:description", content: "A practical comparison of digital nomad visas, tax systems, and residency pathways." },
    ],
  }),
  component: Page,
});

function Page() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [error, setError] = useState("");
async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (!email || status === "loading") return;
    setStatus("loading");
    setError("");
    try {
      const fd = new FormData();
      fd.append("fields[email]", email);
      fd.append("ml-submit", "1");
      fd.append("anticsrf", "true");
      await fetch("https://assets.mailerlite.com/jsonp/2381757/forms/191438892206917354/subscribe", {
        method: "POST",
        body: fd,
        mode: "no-cors",
      });
      setStatus("success");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
      setStatus("error");
    }
  }
  
  return (
    <PageShell>
      <section
        className="px-6 md:px-16 py-24 md:py-32"
        style={{ backgroundColor: "#14181F", color: "#ffffff" }}
      >
        <div className="max-w-3xl mx-auto">
          <span className="text-[10px] font-mono uppercase tracking-widest" style={{ color: "#2EE67A" }}>
            Research Guide
          </span>
          <h1 className="mt-6 text-5xl md:text-7xl font-black uppercase tracking-tighter leading-[0.9]">
            The 2026 Escape Hatch
          </h1>
          <p className="mt-8 text-lg leading-relaxed" style={{ color: "#cbd5e1" }}>
            A practical comparison of digital nomad visas, tax systems, and residency pathways. Delivered to your inbox.
          </p>
          <div className="mt-12 max-w-xl">
            {status === "success" ? (
              <div
                className="border px-6 py-5 text-sm"
                style={{ borderColor: "#2EE67A", color: "#2EE67A" }}
              >
                Check your inbox — your guide is on its way.
              </div>
            ) : (
              <form onSubmit={onSubmit} className="flex flex-col sm:flex-row gap-3">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  disabled={status === "loading"}
                  className="flex-1 px-5 py-4 text-sm outline-none disabled:opacity-60"
                  style={{
                    backgroundColor: "#0b0e13",
                    color: "#ffffff",
                    border: "1px solid #2a2f3a",
                  }}
                />
                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="px-8 py-4 text-xs font-black uppercase tracking-widest disabled:opacity-60"
                  style={{ backgroundColor: "#2EE67A", color: "#0b0e13" }}
                >
                  {status === "loading" ? "Sending..." : "Get the Guide"}
                </button>
              </form>
            )}
            {error && <p className="mt-3 text-xs" style={{ color: "#ff6b6b" }}>{error}</p>}
            <p className="mt-4 text-xs" style={{ color: "#64748b" }}>
              One email. Unsubscribe anytime.
            </p>
            </div>
        
        </div>
       
      </section>
    </PageShell>
  );
}
