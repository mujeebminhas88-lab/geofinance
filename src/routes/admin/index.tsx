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

const STATUS_COLORS: Record<string, string> = {
  published: 'bg-emerald-100 text-emerald-700',
  draft: 'bg-zinc-100 text-zinc-600',
  archived: 'bg-amber-100 text-amber-700',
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
    <div className="p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-zinc-900">{greeting}</h1>
        <p className="text-zinc-500 mt-1">Here's what's happening with your site today.</p>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard
          label="Total Posts"
          value={stats?.total ?? '—'}
          icon={FileText}
          iconBg="bg-blue-50"
          iconColor="text-blue-600"
        />
        <StatCard
          label="Published"
          value={stats?.published ?? '—'}
          icon={Eye}
          iconBg="bg-emerald-50"
          iconColor="text-emerald-600"
        />
        <StatCard
          label="Drafts"
          value={stats?.drafts ?? '—'}
          icon={Clock}
          iconBg="bg-amber-50"
          iconColor="text-amber-600"
        />
        <StatCard
          label="Subscribers"
          value={subStats?.total ?? '—'}
          icon={Users}
          iconBg="bg-purple-50"
          iconColor="text-purple-600"
          hint={subStats ? `${subStats.active} active` : 'Loading…'}
        />
      </div>

      {/* Quick actions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-8">
        <Link
          to="/admin/blog/new"
          className="flex items-center gap-4 p-5 bg-zinc-900 rounded-xl hover:bg-zinc-800 transition-colors group"
        >
          <div className="w-10 h-10 rounded-lg bg-amber-500 flex items-center justify-center flex-shrink-0">
            <PenSquare className="w-5 h-5 text-zinc-950" />
          </div>
          <div>
            <p className="text-white font-medium">New Blog Post</p>
            <p className="text-zinc-500 text-sm">Start writing</p>
          </div>
          <ArrowRight className="w-4 h-4 text-zinc-600 ml-auto group-hover:text-zinc-400 transition-colors" />
        </Link>
        <Link
          to="/admin/site-settings"
          className="flex items-center gap-4 p-5 bg-white border border-zinc-200 rounded-xl hover:border-zinc-400 transition-colors group"
        >
          <div className="w-10 h-10 rounded-lg bg-zinc-100 flex items-center justify-center flex-shrink-0">
            <TrendingUp className="w-5 h-5 text-zinc-600" />
          </div>
          <div>
            <p className="text-zinc-900 font-medium">Site Settings</p>
            <p className="text-zinc-500 text-sm">Edit homepage & SEO</p>
          </div>
          <ArrowRight className="w-4 h-4 text-zinc-400 ml-auto group-hover:text-zinc-600 transition-colors" />
        </Link>
        <Link
          to="/admin/subscribers"
          className="flex items-center gap-4 p-5 bg-white border border-zinc-200 rounded-xl hover:border-zinc-400 transition-colors group"
        >
          <div className="w-10 h-10 rounded-lg bg-zinc-100 flex items-center justify-center flex-shrink-0">
            <Users className="w-5 h-5 text-zinc-600" />
          </div>
          <div>
            <p className="text-zinc-900 font-medium">Subscribers</p>
            <p className="text-zinc-500 text-sm">View MailerLite list</p>
          </div>
          <ArrowRight className="w-4 h-4 text-zinc-400 ml-auto group-hover:text-zinc-600 transition-colors" />
        </Link>
      </div>

      {/* Recent posts */}
      <div className="bg-white border border-zinc-200 rounded-xl overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-zinc-100">
          <h2 className="font-semibold text-zinc-900">Recent Posts</h2>
          <Link to="/admin/blog" className="text-sm text-zinc-500 hover:text-zinc-900 flex items-center gap-1">
            View all <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
        {!recentPosts || recentPosts.length === 0 ? (
          <div className="px-6 py-12 text-center">
            <FileText className="w-10 h-10 text-zinc-300 mx-auto mb-3" />
            <p className="text-zinc-500 text-sm">No posts yet.</p>
            <Link to="/admin/blog/new" className="mt-3 inline-flex text-sm text-zinc-900 font-medium hover:underline">
              Create your first post →
            </Link>
          </div>
        ) : (
          <table className="w-full">
            <thead>
              <tr className="border-b border-zinc-100">
                <th className="text-left text-xs font-semibold text-zinc-500 uppercase tracking-wide px-6 py-3">Title</th>
                <th className="text-left text-xs font-semibold text-zinc-500 uppercase tracking-wide px-4 py-3 hidden sm:table-cell">Category</th>
                <th className="text-left text-xs font-semibold text-zinc-500 uppercase tracking-wide px-4 py-3">Status</th>
                <th className="text-left text-xs font-semibold text-zinc-500 uppercase tracking-wide px-4 py-3 hidden lg:table-cell">Date</th>
                <th className="px-4 py-3" />
              </tr>
            </thead>
            <tbody>
              {recentPosts.map((post) => (
                <tr key={post.id} className="border-b border-zinc-50 last:border-0 hover:bg-zinc-50 transition-colors">
                  <td className="px-6 py-4">
                    <p className="text-sm font-medium text-zinc-900 truncate max-w-[280px]">{post.title || 'Untitled'}</p>
                  </td>
                  <td className="px-4 py-4 hidden sm:table-cell">
                    <span className="text-sm text-zinc-500 capitalize">{post.category || '—'}</span>
                  </td>
                  <td className="px-4 py-4">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium capitalize ${STATUS_COLORS[post.status] || ''}`}>
                      {post.status}
                    </span>
                  </td>
                  <td className="px-4 py-4 hidden lg:table-cell">
                    <span className="text-sm text-zinc-500">
                      {format(new Date(post.created_at), 'MMM d, yyyy')}
                    </span>
                  </td>
                  <td className="px-4 py-4">
                    <Link
                      to="/admin/blog/$postId"
                      params={{ postId: post.id }}
                      className="text-xs text-zinc-500 hover:text-zinc-900 font-medium"
                    >
                      Edit
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  )
}

function StatCard({
  label,
  value,
  icon: Icon,
  iconBg,
  iconColor,
  hint,
}: {
  label: string
  value: number | string
  icon: React.ElementType
  iconBg: string
  iconColor: string
  hint?: string
}) {
  return (
    <div className="bg-white border border-zinc-200 rounded-xl p-5">
      <div className="flex items-center justify-between mb-4">
        <p className="text-sm font-medium text-zinc-500">{label}</p>
        <div className={`w-9 h-9 rounded-lg ${iconBg} flex items-center justify-center`}>
          <Icon className={`w-4.5 h-4.5 ${iconColor}`} />
        </div>
      </div>
      <p className="text-3xl font-bold text-zinc-900">{value}</p>
      {hint && <p className="text-xs text-zinc-400 mt-1">{hint}</p>}
    </div>
  )
}
