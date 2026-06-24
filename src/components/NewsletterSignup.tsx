import { useState, type FormEvent } from 'react'
import { createServerFn } from '@tanstack/react-start'
import { Loader2 } from 'lucide-react'

// Server function — API key stays server-side
const subscribeToMailerLite = createServerFn({ method: 'POST' })
  .inputValidator((data: { email: string }) => data)
  .handler(async ({ data }) => {
    const { email } = data
    const apiKey = process.env.MAILERLITE_API_KEY
    if (!apiKey) {
      console.log('[Newsletter] No MAILERLITE_API_KEY set — skipping API call for:', email)
      return { success: true }
    }

    const res = await fetch('https://connect.mailerlite.com/api/subscribers', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({ 
        email,
        groups: ["188822013811361112"]
      }),
    })


    if (!res.ok) {
      const err = await res.json().catch(() => ({}))
      throw new Error((err as any)?.message ?? 'Subscription failed')
    }

    return { success: true }
  })

interface Props {
  variant?: 'hero' | 'inline' | 'compact'
}

export function NewsletterSignup({ variant = 'hero' }: Props) {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function onSubmit(e: FormEvent) {
    e.preventDefault()
    if (!email || loading) return
    setLoading(true)
    setError('')
    try {
      await subscribeToMailerLite({ data: { email } })
      setSubmitted(true)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong')
    } finally {
      setLoading(false)
    }
  }

  if (variant === 'compact') {
    return (
      <form onSubmit={onSubmit} className="flex gap-2">
        <input
          type="email"
          id="compact-email"
          name="email"
          autocomplete="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="EMAIL"
          disabled={submitted || loading}
          className="bg-secondary border border-border p-2 flex-1 text-[10px] outline-none focus:border-accent disabled:opacity-60"
        />
        <button
          type="submit"
          disabled={submitted || loading}
          className="bg-accent text-accent-foreground px-4 py-2 text-[10px] font-black uppercase disabled:opacity-60"
        >
          {loading ? '...' : submitted ? 'OK' : 'Go'}
        </button>
      </form>
    )
  }

  if (submitted) {
    return (
      <div className="border border-border px-6 py-5 text-xs font-mono uppercase text-accent">
        You're subscribed — first issue incoming.
      </div>
    )
  }

  return (
    <div>
      <form id="subscribe" onSubmit={onSubmit} className="flex flex-col sm:flex-row gap-0 border border-border focus-within:border-accent transition-colors">
        <input
          type="email"
          id="email"
          name="email"
          autocomplete="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="EMAIL@ADDRESS.COM"
          disabled={loading}
          className="bg-transparent px-6 py-5 flex-1 outline-none text-xs font-mono uppercase disabled:opacity-60"
        />
        <button
          type="submit"
          disabled={loading}
          className="bg-foreground text-background px-8 py-5 text-xs font-black uppercase tracking-widest hover:bg-accent hover:text-accent-foreground transition-colors active:scale-[0.98] disabled:opacity-60 flex items-center justify-center gap-2"
        >
          {loading ? <><Loader2 className="w-3 h-3 animate-spin" /> Subscribing...</> : 'Join Briefing'}
        </button>
      </form>
      {error && <p className="text-red-500 text-xs mt-2 font-mono">{error}</p>}
    </div>
  )
}
