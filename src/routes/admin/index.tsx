import { createFileRoute, Link } from '@tanstack/react-router'
import { useQuery } from '@tanstack/react-query'
import { FileText, Users, TrendingUp, Clock, ArrowRight, PenSquare, Eye } from 'lucide-react'
import { supabase } from '@/lib/supabase'
import { format } from 'date-fns'
import { fetchSubscriberStats } from './subscribers'

export const Route = createFileRoute('/admin/')({
  head: () => ({ meta: [{ title: 'Dashboard — GeoFinance Admin' }] }),
  component: AdminDashboard,
})

function useStats() {
  return useQuery({
    queryKey: ['admin-stats'],
    queryFn: async () => {
      const [allPosts, published, drafts] = await Promise.all([
        supabase.from('blog_posts').select('id', { count: 'exact', head: true }),
        supabase.from('blog_posts').select('id', { count: 'exact', head: true }).eq('status', 'published'),
        supabase.from('blog_posts').select('id', { count: 'exact', head: true }).eq('status', 'draft'),
      ])
      return {
        total: allPosts.count ?? 0,
        published: published.count ?? 0,
        drafts: drafts.count ?? 0,
      }
    },
  })
}

function useRecentPosts() {
  return useQuery({
    queryKey: ['admin-recent-posts'],
    queryFn: async () => {
      const { data } = await supabase
        .from('blog_posts')
        .select('id, title, status, category, created_at, published_at')
        .order('created_at', { ascending: false })
        .limit(6)
      return data ?? []
    },
  })
}

// UPDATED: Tactical dark badges for status chips instead of bright calico blocks
const STATUS_COLORS: Record<string, string> = {
  published: 'bg-[#00FF87]/10 text-[#00FF87] border border-[#00FF87]/20',
  draft: 'bg-zinc-800 text-zinc-400 border border-zinc-700',
  archived: 'bg-red-500/10 text-red-400 border border-red-500/20',
}

function AdminDashboard() {
  const { data: stats } = useStats()
  const { data: recentPosts } = useRecentPosts()
  const { data: subStats } = useQuery({
    queryKey: ['admin-subscriber-stats'],
    queryFn: () => fetchSubscriberStats(),
    staleTime: 5 * 60 * 1000,
  })
  
  const hour = new Date().getHours()
  const greeting = hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening'

  return (
    <div className="p-8 bg-[#090909] min-h-screen text-white selection:bg-[#00FF87] selection:text-black">
      {/* Dynamic Operational Header */}
      <div className="mb-10 flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-zinc-900 pb-6">
        <div>
          <h1 className="text-3xl font-black uppercase tracking-tight text-white">{greeting}</h1>
          <p className="text-zinc-500 text-xs font-mono uppercase tracking-wider mt-1">
            System Node Active • Monitoring Operations
          </p>
        </div>
        <div className="text-right hidden md:block">
          <p className="text-zinc-600 text-[10px] font-mono uppercase tracking-widest">Server Time</p>
          <p className="text-zinc-400 text-sm font-mono">{format(new Date(), 'HH:mm:ss xxxx')}</p>
        </div>
      </div>

      {/* Modernized Metric Matrix Layout */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard
          label="Total Intell Posts"
          value={stats?.total ?? '—'}
          icon={FileText}
          iconColor="text-[#00FF87]"
        />
        <StatCard
          label="Live Briefings"
          value={stats?.published ?? '—'}
          icon={Eye}
          iconColor="text-emerald-400"
        />
        <StatCard
          label="Pending Drafts"
          value={stats?.drafts ?? '—'}
          icon={Clock}
          iconColor="text-zinc-400"
        />
        <StatCard
          label="Network Subscribers"
          value={subStats?.total ?? '—'}
          icon={Users}
          iconColor="text-[#00FF87]"
          hint={subStats ? `${subStats.active} active operator relays` : 'Awaiting sync...'}
        />
      </div>

      {/* Tactical Quick Action Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-10">
        <Link
          to="/admin/blog/new"
          className="flex items-center gap-4 p-5 bg-[#111111] border border-zinc-900 rounded-xl hover:border-[#00FF87]/30 transition-all duration-200 group relative overflow-hidden"
        >
          <div className="w-10 h-10 rounded-lg bg-[#00FF87] flex items-center justify-center flex-shrink-0 shadow-[0_0_15px_rgba(0,255,135,0.15)]">
            <PenSquare className="w-5 h-5 text-black font-black" />
          </div>
          <div>
            <p className="text-white font-bold uppercase tracking-wide text-xs">New Intel Dispatch</p>
            <p className="text-zinc-500 text-[11px] font-mono mt-0.5">Initialize rich-text publisher</p>
          </div>
          <ArrowRight className="w-4 h-4 text-zinc-700 ml-auto group-hover:text-[#00FF87] group-hover:translate-x-1 transition-all" />
        </Link>

        <Link
          to="/admin/site-settings"
          className="flex items-center gap-4 p-5 bg-[#111111] border border-zinc-900 rounded-xl hover:border-[#00FF87]/30 transition-all duration-200 group"
        >
          <div className="w-10 h-10 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-center flex-shrink-0">
            <TrendingUp className="w-5 h-5 text-zinc-400 group-hover:text-white transition-colors" />
          </div>
          <div>
            <p className="text-zinc-300 font-bold uppercase tracking-wide text-xs group-hover:text-white transition-colors">Core Site Parameters</p>
            <p className="text-zinc-500 text-[11px] font-mono mt-0.5">Configure landing configurations & SEO</p>
          </div>
          <ArrowRight className="w-4 h-4 text-zinc-700 ml-auto group-hover:text-[#00FF87] group-hover:translate-x-1 transition-all" />
        </Link>

        <Link
          to="/admin/subscribers"
          className="flex items-center gap-4 p-5 bg-[#111111] border border-zinc-900 rounded-xl hover:border-[#00FF87]/30 transition-all duration-200 group"
        >
          <div className="w-10 h-10 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-center flex-shrink-0">
            <Users className="w-5 h-5 text-zinc-400 group-hover:text-white transition-colors" />
          </div>
          <div>
            <p className="text-zinc-300 font-bold uppercase tracking-wide text-xs group-hover:text-white transition-colors">Distribution Nodes</p>
            <p className="text-zinc-500 text-[11px] font-mono mt-0.5">Audit global subscriber data telemetry</p>
          </div>
          <ArrowRight className="w-4 h-4 text-zinc-700 ml-auto group-hover:text-[#00FF87] group-hover:translate-x-1 transition-all" />
        </Link>
      </div>

      {/* Database Output Log Table (Recent Posts) */}
      <div className="bg-[#111111] border border-zinc-900 rounded-xl overflow-hidden shadow-xl">
        <div className="flex items-center justify-between px-6 py-4 border-b border-zinc-900 bg-zinc-900/30">
          <h2 className="font-bold text-sm uppercase tracking-wider font-mono text-zinc-300">Recent Ledger Dispatches</h2>
          <Link to="/admin/blog" className="text-xs font-mono text-[#00FF87] hover:underline flex items-center gap-1.5">
            View Archive Registry <ArrowRight className="w-3 h-3" />
          </Link>
        </div>
        
        {!recentPosts || recentPosts.length === 0 ? (
          <div className="px-6 py-16 text-center">
            <FileText className="w-10 h-10 text-zinc-800 mx-auto mb-3 animate-pulse" />
            <p className="text-zinc-500 text-sm font-mono">No operational logs found in active tables.</p>
            <Link to="/admin/blog/new" className="mt-3 inline-flex text-xs font-mono uppercase tracking-wider bg-[#00FF87]/10 text-[#00FF87] px-4 py-2 rounded border border-[#00FF87]/20 hover:bg-[#00FF87]/20 transition-all">
              Deploy First Entry
            </Link>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-zinc-900 text-zinc-500 bg-zinc-900/10">
                  <th className="text-xs font-mono uppercase tracking-wider px-6 py-3.5">Log Title</th>
                  <th className="text-xs font-mono uppercase tracking-wider px-4 py-3.5 hidden sm:table-cell">Matrix Category</th>
                  <th className="text-xs font-mono uppercase tracking-wider px-4 py-3.5">System Status</th>
                  <th className="text-xs font-mono uppercase tracking-wider px-4 py-3.5 hidden lg:table-cell">Timestamp</th>
                  <th className="px-4 py-3.5 text-right font-mono text-xs uppercase tracking-wider pr-6">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-900/60 font-sans">
                {recentPosts.map((post) => (
                  <tr key={post.id} className="hover:bg-zinc-900/40 transition-colors group">
                    <td className="px-6 py-4">
                      <p className="text-sm font-bold text-zinc-100 group-hover:text-white truncate max-w-[280px] lg:max-w-[400px]">
                        {post.title || 'Untitled Ledger Block'}
                      </p>
                    </td>
                    <td className="px-4 py-4 hidden sm:table-cell">
                      <span className="text-xs font-mono bg-zinc-900 text-zinc-400 border border-zinc-800 px-2 py-1 rounded">
                        {post.category || 'General'}
                      </span>
                    </td>
                    <td className="px-4 py-4">
                      <span className={`inline-flex items-center px-2 py-0.5 rounded text-[11px] font-mono font-medium tracking-wide capitalize ${STATUS_COLORS[post.status] || ''}`}>
                        {post.status}
                      </span>
                    </td>
                    <td className="px-4 py-4 hidden lg:table-cell">
                      <span className="text-xs font-mono text-zinc-500">
                        {format(new Date(post.created_at), 'yyyy-MM-dd HH:mm')}
                      </span>
                    </td>
                    <td className="px-4 py-4 text-right pr-6">
                      <Link
                        to="/admin/blog/$postId"
                        params={{ postId: post.id }}
                        className="text-xs font-mono bg-zinc-900 text-zinc-400 hover:text-[#00FF87] hover:border-[#00FF87]/30 px-3 py-1.5 rounded border border-zinc-800 transition-all inline-block"
                      >
                        Modify
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}

function StatCard({
  label,
  value,
  icon: Icon,
  iconColor,
  hint,
}: {
  label: string
  value: number | string
  icon: React.ElementType
  iconColor: string
  hint?: string
}) {
  return (
    <div className="bg-[#111111] border border-zinc-900 rounded-xl p-5 hover:border-zinc-800 transition-all duration-200">
      <div className="flex items-center justify-between mb-3">
        <p className="text-[10px] font-mono uppercase tracking-widest text-zinc-500">{label}</p>
        <div className="w-8 h-8 rounded-md bg-zinc-900 border border-zinc-800 flex items-center justify-center">
          <Icon className={`w-4 h-4 ${iconColor}`} />
        </div>
      </div>
      <p className="text-3xl font-black text-white tracking-tight font-sans">{value}</p>
      {hint && <p className="text-[10px] font-mono text-zinc-500 tracking-wide mt-2 border-t border-zinc-900 pt-2">{hint}</p>}
    </div>
  )
}
