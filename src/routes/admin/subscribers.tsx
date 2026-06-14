import { createFileRoute } from '@tanstack/react-router'
import { createServerFn } from '@tanstack/react-start'
import { useQuery } from '@tanstack/react-query'
import { useState } from 'react'
import { Users, Search, ExternalLink, Loader2, RefreshCw, AlertCircle } from 'lucide-react'
import { format } from 'date-fns'
import type { MailerLiteSubscriber } from '@/lib/types'

// Server function — API key stays server-side
const fetchSubscribers = createServerFn({ method: 'GET' })
  .inputValidator((data: { page?: number; limit?: number; search?: string }) => data)
  .handler(async ({ data }) => {
    const apiKey = process.env.MAILERLITE_API_KEY
    if (!apiKey) return { data: [], meta: { total: 0 }, error: 'MAILERLITE_API_KEY not configured' }

    const params = new URLSearchParams({
      limit: String(data.limit ?? 25),
      page: String(data.page ?? 1),
    })
    if (data.search) params.set('filter[email]', data.search)

    const res = await fetch(`https://connect.mailerlite.com/api/subscribers?${params}`, {
      headers: {
        Authorization: `Bearer ${apiKey}`,
        Accept: 'application/json',
        'Content-Type': 'application/json',
      },
    })
    if (!res.ok) return { data: [], meta: { total: 0 }, error: `MailerLite API error: ${res.status}` }
    return res.json()
  })

// MailerLite v2 cursor pagination doesn't return a total count, so we tally
// by paging with the max page size. Cheap enough for typical newsletter lists.
async function tallySubscribers(apiKey: string, status?: string): Promise<number> {
  let total = 0
  let cursor: string | undefined
  for (let i = 0; i < 50; i++) {
    const params = new URLSearchParams({ limit: '100' })
    if (cursor) params.set('cursor', cursor)
    if (status) params.set('filter[status]', status)
    const res = await fetch(`https://connect.mailerlite.com/api/subscribers?${params}`, {
      headers: { Authorization: `Bearer ${apiKey}`, Accept: 'application/json' },
    })
    if (!res.ok) break
    const json = await res.json() as { data: unknown[]; meta?: { next_cursor?: string | null } }
    total += json.data?.length ?? 0
    const next = json.meta?.next_cursor
    if (!next) break
    cursor = next
  }
  return total
}

export const fetchSubscriberStats = createServerFn({ method: 'GET' }).handler(async () => {
  const apiKey = process.env.MAILERLITE_API_KEY
  if (!apiKey) return { active: 0, total: 0 }
  const [total, active] = await Promise.all([
    tallySubscribers(apiKey),
    tallySubscribers(apiKey, 'active'),
  ])
  return { active, total }
})

export const Route = createFileRoute('/admin/subscribers')({
  head: () => ({ meta: [{ title: 'Subscribers — GeoFinance Admin' }] }),
  component: SubscribersPage,
})

const STATUS_STYLE: Record<string, string> = {
  active: 'bg-emerald-100 text-emerald-700',
  unsubscribed: 'bg-zinc-100 text-zinc-600',
  unconfirmed: 'bg-amber-100 text-amber-700',
  bounced: 'bg-red-100 text-red-700',
  junk: 'bg-red-100 text-red-700',
}

function SubscribersPage() {
  const [search, setSearch] = useState('')
  const [page, setPage] = useState(1)
  const [debouncedSearch, setDebouncedSearch] = useState('')

  const handleSearch = (val: string) => {
    setSearch(val)
    clearTimeout((window as any)._searchTimeout)
    ;(window as any)._searchTimeout = setTimeout(() => {
      setDebouncedSearch(val)
      setPage(1)
    }, 400)
  }

  const { data, isLoading, refetch, isRefetching } = useQuery({
    queryKey: ['subscribers', page, debouncedSearch],
    queryFn: () => fetchSubscribers({ data: { page, limit: 25, search: debouncedSearch || undefined } }),
  })

  const { data: stats } = useQuery({
    queryKey: ['subscriber-stats'],
    queryFn: () => fetchSubscriberStats(),
    staleTime: 5 * 60 * 1000,
  })

  const subscribers: MailerLiteSubscriber[] = data?.data ?? []
  const total: number = stats?.total ?? subscribers.length
  const totalPages = Math.max(1, Math.ceil(total / 25))
  const hasError = !!data?.error

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-zinc-900">Subscribers</h1>
          <p className="text-zinc-500 mt-1">Powered by MailerLite</p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => refetch()}
            disabled={isRefetching}
            className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-zinc-600 bg-white border border-zinc-200 rounded-xl hover:bg-zinc-50"
          >
            <RefreshCw className={`w-4 h-4 ${isRefetching ? 'animate-spin' : ''}`} />
            Refresh
          </button>
          <a
            href="https://app.mailerlite.com"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-zinc-600 bg-white border border-zinc-200 rounded-xl hover:bg-zinc-50"
          >
            <ExternalLink className="w-4 h-4" />
            Open MailerLite
          </a>
        </div>
      </div>

      {hasError ? (
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-6 mb-6 flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
          <div>
            <p className="font-medium text-amber-900">MailerLite not connected</p>
            <p className="text-sm text-amber-700 mt-1">{data?.error}</p>
            <p className="text-sm text-amber-700 mt-2">
              Add <code className="bg-amber-100 px-1 rounded font-mono text-xs">MAILERLITE_API_KEY</code> to your{' '}
              <code className="bg-amber-100 px-1 rounded font-mono text-xs">.env</code> file to connect your subscriber list.
            </p>
          </div>
        </div>
      ) : (
        <>
          {/* Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
            <StatCard label="Total Subscribers" value={total} icon={Users} color="text-blue-600" bg="bg-blue-50" />
            <StatCard label="Active" value={stats?.active ?? '—'} icon={Users} color="text-emerald-600" bg="bg-emerald-50" />
            <StatCard label="This Page" value={subscribers.length} icon={Users} color="text-zinc-600" bg="bg-zinc-100" />
          </div>
        </>
      )}

      {/* Search */}
      <div className="relative max-w-sm mb-5">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
        <input
          type="text"
          value={search}
          onChange={(e) => handleSearch(e.target.value)}
          placeholder="Search by email..."
          className="w-full pl-9 pr-4 py-2 text-sm border border-zinc-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-zinc-900 bg-white"
        />
      </div>

      {/* Table */}
      <div className="bg-white border border-zinc-200 rounded-xl overflow-hidden">
        {isLoading ? (
          <div className="flex items-center justify-center h-48">
            <Loader2 className="w-8 h-8 animate-spin text-zinc-400" />
          </div>
        ) : subscribers.length === 0 ? (
          <div className="text-center py-16">
            <Users className="w-12 h-12 text-zinc-200 mx-auto mb-4" />
            <p className="text-zinc-500 font-medium">
              {hasError ? 'Connect MailerLite to see subscribers' : 'No subscribers found'}
            </p>
          </div>
        ) : (
          <>
            <table className="w-full">
              <thead>
                <tr className="border-b border-zinc-100 bg-zinc-50/50">
                  <th className="text-left text-xs font-semibold text-zinc-500 uppercase tracking-wide px-6 py-3">Email</th>
                  <th className="text-left text-xs font-semibold text-zinc-500 uppercase tracking-wide px-4 py-3 hidden md:table-cell">Name</th>
                  <th className="text-left text-xs font-semibold text-zinc-500 uppercase tracking-wide px-4 py-3">Status</th>
                  <th className="text-left text-xs font-semibold text-zinc-500 uppercase tracking-wide px-4 py-3 hidden lg:table-cell">Subscribed</th>
                </tr>
              </thead>
              <tbody>
                {subscribers.map((sub) => (
                  <tr key={sub.id} className="border-b border-zinc-50 last:border-0 hover:bg-zinc-50/50 transition-colors">
                    <td className="px-6 py-3.5">
                      <p className="text-sm text-zinc-900">{sub.email}</p>
                    </td>
                    <td className="px-4 py-3.5 hidden md:table-cell">
                      <p className="text-sm text-zinc-500">
                        {[sub.fields?.name, sub.fields?.last_name].filter(Boolean).join(' ') || '—'}
                      </p>
                    </td>
                    <td className="px-4 py-3.5">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium capitalize ${STATUS_STYLE[sub.status] ?? ''}`}>
                        {sub.status}
                      </span>
                    </td>
                    <td className="px-4 py-3.5 hidden lg:table-cell">
                      <p className="text-sm text-zinc-500">
                        {sub.subscribed_at ? format(new Date(sub.subscribed_at), 'MMM d, yyyy') : '—'}
                      </p>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex items-center justify-between px-6 py-4 border-t border-zinc-100">
                <p className="text-sm text-zinc-500">Page {page} of {totalPages} ({total} total)</p>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setPage(p => Math.max(1, p - 1))}
                    disabled={page === 1}
                    className="px-3 py-1.5 text-sm border border-zinc-200 rounded-lg disabled:opacity-40 hover:bg-zinc-50"
                  >
                    Previous
                  </button>
                  <button
                    onClick={() => setPage(p => Math.min(totalPages, p + 1))}
                    disabled={page === totalPages}
                    className="px-3 py-1.5 text-sm border border-zinc-200 rounded-lg disabled:opacity-40 hover:bg-zinc-50"
                  >
                    Next
                  </button>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  )
}

function StatCard({ label, value, icon: Icon, color, bg }: {
  label: string; value: number | string; icon: React.ElementType; color: string; bg: string
}) {
  return (
    <div className="bg-white border border-zinc-200 rounded-xl p-5">
      <div className="flex items-center justify-between mb-3">
        <p className="text-sm font-medium text-zinc-500">{label}</p>
        <div className={`w-8 h-8 rounded-lg ${bg} flex items-center justify-center`}>
          <Icon className={`w-4 h-4 ${color}`} />
        </div>
      </div>
      <p className="text-3xl font-bold text-zinc-900">{value}</p>
    </div>
  )
}
