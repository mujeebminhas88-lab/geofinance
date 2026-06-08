import { useState, type FormEvent } from "react";

interface Props {
  variant?: "hero" | "inline" | "compact";
}

export function NewsletterSignup({ variant = "hero" }: Props) {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (!email) return;
    setSubmitted(true);
  }

  if (variant === "compact") {
    return (
      <form onSubmit={onSubmit} className="flex gap-2">
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="EMAIL"
          className="bg-secondary border border-border p-2 flex-1 text-[10px] outline-none focus:border-accent"
        />
        <button className="bg-accent text-accent-foreground px-4 py-2 text-[10px] font-black uppercase">
          {submitted ? "OK" : "Go"}
        </button>
      </form>
    );
  }

  return (
    <form id="subscribe" onSubmit={onSubmit} className="flex flex-col sm:flex-row gap-0 border border-border focus-within:border-accent transition-colors">
      <input
        type="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="EMAIL@ADDRESS.COM"
        className="bg-transparent px-6 py-5 flex-1 outline-none text-xs font-mono uppercase"
      />
      <button className="bg-foreground text-background px-8 py-5 text-xs font-black uppercase tracking-widest hover:bg-accent hover:text-accent-foreground transition-colors active:scale-[0.98]">
        {submitted ? "Subscribed" : "Join Briefing"}
      </button>
    </form>
  );
}
