import { createFileRoute, Link, notFound } from '@tanstack/react-router'
import { useQuery } from '@tanstack/react-query'
import { Clock, ArrowLeft, Tag, Calendar, User } from 'lucide-react'
import { supabase } from '@/lib/supabase'
import { format } from 'date-fns'
import { PageShell } from '@/components/PageShell'
import type { BlogPost } from '@/lib/types'

export const Route = createFileRoute('/blog/$slug')({
  head: ({ params }) => ({
    meta: [{ title: `Blog — GeoFinance Pulse` }],
  }),
  component: BlogPostPage,
})

function BlogPostPage() {
  const { slug } = Route.useParams()

  const { data: post, isLoading, isError } = useQuery({
    queryKey: ['public-post', slug],
    queryFn: async () => {
      const { data } = await supabase
        .from('blog_posts')
        .select('*')
        .eq('slug', slug)
        .eq('status', 'published')
        .single()
      return data as BlogPost | null
    },
  })

  if (isLoading) {
    return (
      <PageShell>
        <div className="max-w-3xl mx-auto px-4 sm:px-8 py-24 animate-pulse space-y-6">
          <div className="h-8 bg-zinc-100 rounded w-3/4" />
          <div className="h-4 bg-zinc-100 rounded w-1/2" />
          <div className="h-64 bg-zinc-100 rounded-xl" />
          <div className="space-y-3">
            {[...Array(8)].map((_, i) => <div key={i} className="h-4 bg-zinc-100 rounded" />)}
          </div>
        </div>
      </PageShell>
    )
  }

  if (!post) {
    return (
      <PageShell>
        <div className="max-w-3xl mx-auto px-4 sm:px-8 py-24 text-center">
          <h1 className="text-2xl font-bold text-zinc-900 mb-4">Post not found</h1>
          <Link to="/blog" className="text-amber-600 hover:underline">← Back to blog</Link>
        </div>
      </PageShell>
    )
  }

  return (
    <PageShell>
      <article className="max-w-3xl mx-auto px-4 sm:px-8 py-16">
        {/* Back link */}
        <Link
          to="/blog"
          className="inline-flex items-center gap-2 text-sm text-zinc-500 hover:text-zinc-900 mb-8 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          All Posts
        </Link>

        {/* Meta */}
        <div className="flex flex-wrap items-center gap-4 mb-4">
          {post.category && (
            <span className="flex items-center gap-1.5 text-xs font-semibold text-amber-600 uppercase tracking-wider">
              <Tag className="w-3 h-3" />
              {post.category.replace('-', ' ')}
            </span>
          )}
          <span className="flex items-center gap-1.5 text-xs text-zinc-400">
            <Clock className="w-3 h-3" />
            {post.read_time} min read
          </span>
          {post.published_at && (
            <span className="flex items-center gap-1.5 text-xs text-zinc-400">
              <Calendar className="w-3 h-3" />
              {format(new Date(post.published_at), 'MMMM d, yyyy')}
            </span>
          )}
          {post.author && (
            <span className="flex items-center gap-1.5 text-xs text-zinc-400">
              <User className="w-3 h-3" />
              {post.author}
            </span>
          )}
        </div>

        {/* Title */}
        <h1 className="text-3xl sm:text-4xl font-bold text-zinc-900 leading-tight mb-4">
          {post.title}
        </h1>

        {/* Excerpt */}
        {post.excerpt && (
          <p className="text-xl text-zinc-500 leading-relaxed mb-8 border-l-4 border-amber-500 pl-5">
            {post.excerpt}
          </p>
        )}

        {/* Featured image */}
        {post.featured_image && (
          <div className="mb-10 rounded-2xl overflow-hidden">
            <img src={post.featured_image} alt={post.title} className="w-full h-auto" />
          </div>
        )}

        {/* Content */}
        <div
          className="prose prose-zinc prose-lg max-w-none
            prose-headings:font-bold prose-headings:text-zinc-900
            prose-a:text-amber-600 prose-a:no-underline hover:prose-a:underline
            prose-blockquote:border-amber-500 prose-blockquote:text-zinc-600
            prose-code:text-zinc-800 prose-code:bg-zinc-100 prose-code:px-1 prose-code:rounded
            prose-pre:bg-zinc-900 prose-pre:text-zinc-100
            prose-img:rounded-xl"
          dangerouslySetInnerHTML={{ __html: post.content }}
        />

        {/* Tags */}
        {post.tags && post.tags.length > 0 && (
          <div className="mt-12 pt-8 border-t border-zinc-100">
            <p className="text-sm text-zinc-500 mb-3">Tagged:</p>
            <div className="flex flex-wrap gap-2">
              {post.tags.map((tag) => (
                <span key={tag} className="px-3 py-1 bg-zinc-100 text-zinc-600 text-sm rounded-full">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Back nav */}
        <div className="mt-12 pt-8 border-t border-zinc-100">
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 text-sm font-medium text-zinc-900 hover:text-amber-600 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to all posts
          </Link>
        </div>
      </article>
    </PageShell>
  )
}
