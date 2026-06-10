import { createFileRoute, Link } from '@tanstack/react-router'
import { useQuery } from '@tanstack/react-query'
import { Clock, ArrowRight, Tag } from 'lucide-react'
import { supabase } from '@/lib/supabase'
import { format } from 'date-fns'
import { PageShell, PageHero } from '@/components/PageShell'
import type { BlogPost } from '@/lib/types'

export const Route = createFileRoute('/blog/')({
  head: () => ({
    meta: [
      { title: 'Blog — GeoFinance Pulse' },
      { name: 'description', content: 'Analysis on geopolitics, sovereign wealth, investing, and macro.' },
    ],
  }),
  component: BlogIndexPage,
})

const CATEGORIES = ['all', 'geopolitics', 'investing', 'money-macro', 'freedom', 'general']

function BlogIndexPage() {
  const { category } = Route.useSearch() as { category?: string }
  const activeCategory = category ?? 'all'

  const { data: posts, isLoading } = useQuery({
    queryKey: ['public-blog', activeCategory],
    queryFn: async () => {
      let q = supabase
        .from('blog_posts')
        .select('id, title, slug, excerpt, featured_image, category, tags, read_time, author, published_at')
        .eq('status', 'published')
        .order('published_at', { ascending: false })
      if (activeCategory !== 'all') q = q.eq('category', activeCategory)
      const { data } = await q
      return (data ?? []) as Partial<BlogPost>[]
    },
  })

  return (
    <PageShell>
      <PageHero eyebrow="Intelligence" title="The Blog" intro="Long-form analysis at the intersection of geopolitics, sovereign wealth, macro, and individual freedom." />

      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-16">
        {/* Category filters */}
        <div className="flex flex-wrap gap-2 mb-10">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat}
              to="/blog"
              search={{ category: cat === 'all' ? undefined : cat } as any}
              className={`px-4 py-1.5 rounded-full text-sm font-medium capitalize transition-colors ${
                activeCategory === cat
                  ? 'bg-zinc-900 text-white'
                  : 'bg-zinc-100 text-zinc-600 hover:bg-zinc-200'
              }`}
            >
              {cat.replace('-', ' ')}
            </Link>
          ))}
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="rounded-xl bg-zinc-100 animate-pulse h-72" />
            ))}
          </div>
        ) : !posts || posts.length === 0 ? (
          <div className="text-center py-24">
            <p className="text-zinc-400 text-lg">No posts in this category yet.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {posts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        )}
      </div>
    </PageShell>
  )
}

function PostCard({ post }: { post: Partial<BlogPost> }) {
  return (
    <Link
      to="/blog/$slug"
      params={{ slug: post.slug! }}
      className="group flex flex-col rounded-xl border border-zinc-200 overflow-hidden hover:border-zinc-400 hover:shadow-md transition-all"
    >
      {post.featured_image ? (
        <div className="aspect-[16/9] overflow-hidden">
          <img
            src={post.featured_image}
            alt={post.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        </div>
      ) : (
        <div className="aspect-[16/9] bg-zinc-100 flex items-center justify-center">
          <span className="text-3xl font-bold text-zinc-300">
            {post.title?.charAt(0).toUpperCase() ?? 'G'}
          </span>
        </div>
      )}

      <div className="flex flex-col flex-1 p-5">
        <div className="flex items-center gap-3 mb-3">
          {post.category && (
            <span className="flex items-center gap-1 text-xs font-medium text-amber-600 uppercase tracking-wide">
              <Tag className="w-3 h-3" />
              {post.category.replace('-', ' ')}
            </span>
          )}
          {post.read_time && (
            <span className="flex items-center gap-1 text-xs text-zinc-400">
              <Clock className="w-3 h-3" />
              {post.read_time} min
            </span>
          )}
        </div>

        <h2 className="font-bold text-zinc-900 leading-snug mb-2 group-hover:text-amber-700 transition-colors line-clamp-2">
          {post.title}
        </h2>

        {post.excerpt && (
          <p className="text-sm text-zinc-500 line-clamp-2 flex-1">{post.excerpt}</p>
        )}

        <div className="flex items-center justify-between mt-4 pt-4 border-t border-zinc-100">
          {post.published_at && (
            <span className="text-xs text-zinc-400">{format(new Date(post.published_at), 'MMM d, yyyy')}</span>
          )}
          <span className="text-xs font-medium text-zinc-900 flex items-center gap-1 ml-auto">
            Read <ArrowRight className="w-3 h-3" />
          </span>
        </div>
      </div>
    </Link>
  )
}
