import { createFileRoute, useNavigate, Link } from '@tanstack/react-router'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { useForm, Controller } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useState, useEffect } from 'react'
import { ArrowLeft, Save, Send, Trash2, ChevronDown, Eye, Loader2 } from 'lucide-react'
import { supabase } from '@/lib/supabase'
import { RichEditor } from '@/components/admin/RichEditor'
import { SEOFields } from '@/components/admin/SEOFields'
import { ImageUpload } from '@/components/admin/ImageUpload'
import { format } from 'date-fns'
import type { PostStatus } from '@/lib/types'

export const Route = createFileRoute('/admin/blog/$postId')({
  head: () => ({ meta: [{ title: 'Edit Post — GeoFinance Admin' }] }),
  component: EditPostPage,
})

const schema = z.object({
  title: z.string().min(1, 'Title is required'),
  slug: z.string().min(1, 'Slug is required').regex(/^[a-z0-9-]+$/, 'Lowercase letters, numbers, hyphens only'),
  excerpt: z.string().max(300).optional().default(''),
  content: z.string().optional().default(''),
  featured_image: z.string().optional().default(''),
  category: z.string().optional().default('general'),
  tags: z.string().optional().default(''),
  status: z.enum(['draft', 'published', 'archived']).default('draft'),
  read_time: z.coerce.number().min(1).max(120).default(5),
  author: z.string().optional().default('GeoFinanced'),
  seo_title: z.string().optional().default(''),
  seo_description: z.string().max(160).optional().default(''),
  seo_keywords: z.string().optional().default(''),
  og_image: z.string().optional().default(''),
  canonical_url: z.string().optional().default(''),
})

type FormValues = z.infer<typeof schema>

const CATEGORIES = ['general', 'geopolitics', 'investing', 'money-macro', 'freedom']

function EditPostPage() {
  const { postId } = Route.useParams()
  const navigate = useNavigate()
  const qc = useQueryClient()
  const [seoOpen, setSeoOpen] = useState(false)
  const [saveMessage, setSaveMessage] = useState('')

  const { data: post, isLoading } = useQuery({
    queryKey: ['admin-post', postId],
    queryFn: async () => {
      const { data, error } = await supabase.from('blog_posts').select('*').eq('id', postId).single()
      if (error) throw error
      return data
    },
  })

  const { register, handleSubmit, control, watch, reset, formState: { errors, isDirty } } = useForm<FormValues>({
    resolver: zodResolver(schema) as any,
  })

  useEffect(() => {
    if (post) {
      reset({
        title: post.title,
        slug: post.slug,
        excerpt: post.excerpt,
        content: post.content,
        featured_image: post.featured_image,
        category: post.category,
        tags: (post.tags ?? []).join(', '),
        status: post.status as any,
        read_time: post.read_time,
        author: post.author,
        seo_title: post.seo_title,
        seo_description: post.seo_description,
        seo_keywords: post.seo_keywords,
        og_image: post.og_image,
        canonical_url: post.canonical_url,
      })
    }
  }, [post, reset])

  const updateMutation = useMutation({
    mutationFn: async (values: FormValues & { status: PostStatus }) => {
      const tags = values.tags ? values.tags.split(',').map(t => t.trim()).filter(Boolean) : []
      const wasPublished = post?.status !== 'published' && values.status === 'published'
      const { error } = await supabase.from('blog_posts').update({
        ...values,
        tags,
        published_at: wasPublished ? new Date().toISOString() : post?.published_at ?? null,
        updated_at: new Date().toISOString(),
      }).eq('id', postId)
      if (error) throw error
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['admin-post', postId] })
      qc.invalidateQueries({ queryKey: ['admin-posts'] })
      setSaveMessage('Saved!')
      setTimeout(() => setSaveMessage(''), 2000)
    },
  })

  const deleteMutation = useMutation({
    mutationFn: async () => {
      await supabase.from('blog_posts').delete().eq('id', postId)
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['admin-posts'] })
      navigate({ to: '/admin/blog' })
    },
  })

  const onSave = handleSubmit((values) => updateMutation.mutate({ ...values, status: values.status as PostStatus }))
  const onPublish = handleSubmit((values) => updateMutation.mutate({ ...values, status: 'published' }))
  const contentValue = watch('content') ?? ''

  const handleDelete = () => {
    if (confirm(`Delete "${post?.title}"? This cannot be undone.`)) {
      deleteMutation.mutate()
    }
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-96">
        <Loader2 className="w-8 h-8 animate-spin text-zinc-400" />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-900">
      {/* Top bar */}
      <div className="sticky top-0 z-20 bg-white border-b border-zinc-200 px-6 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Link
            to="/admin/blog"
            className="p-2 text-zinc-500 hover:text-zinc-900 hover:bg-zinc-100 rounded-lg transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
          </Link>
          <div>
            <span className="text-sm font-medium text-zinc-900 truncate max-w-xs block">
              {post?.title || 'Untitled Post'}
            </span>
            {post?.updated_at && (
              <span className="text-xs text-zinc-400">
                Last updated {format(new Date(post.updated_at), 'MMM d, h:mm a')}
              </span>
            )}
          </div>
        </div>
        <div className="flex items-center gap-2">
          {saveMessage && <span className="text-sm text-emerald-600 font-medium">{saveMessage}</span>}
          {updateMutation.error && (
            <p className="text-red-500 text-sm">{(updateMutation.error as Error).message}</p>
          )}
          {post?.status === 'published' && (
            <a
              href={`/blog/${post.slug}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-zinc-600 hover:text-zinc-900 hover:bg-zinc-100 rounded-xl transition-colors"
            >
              <Eye className="w-4 h-4" />
              View
            </a>
          )}
          <button
            onClick={handleDelete}
            className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-red-600 hover:bg-red-50 rounded-xl transition-colors"
          >
            <Trash2 className="w-4 h-4" />
          </button>
          <button
            onClick={onSave}
            disabled={updateMutation.isPending || !isDirty}
            className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-zinc-700 bg-white border border-zinc-200 rounded-xl hover:bg-zinc-50 disabled:opacity-50"
          >
            {updateMutation.isPending ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
            Save
          </button>
          {post?.status !== 'published' && (
            <button
              onClick={onPublish}
              disabled={updateMutation.isPending}
              className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-zinc-900 rounded-xl hover:bg-zinc-800 disabled:opacity-50"
            >
              <Send className="w-4 h-4" />
              Publish
            </button>
          )}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8 flex gap-6">
        {/* Main editor */}
        <div className="flex-1 min-w-0 space-y-5">
          <input
            {...register('title')}
            placeholder="Post title..."
            className="w-full text-3xl font-bold text-zinc-900 placeholder-zinc-300 bg-transparent border-0 focus:outline-none focus:ring-0 p-0"
          />
          {errors.title && <p className="text-red-500 text-sm">{errors.title.message}</p>}

          <textarea
            {...register('excerpt')}
            rows={2}
            placeholder="Short excerpt shown in previews..."
            className="w-full text-base text-zinc-500 placeholder-zinc-300 bg-transparent border-0 focus:outline-none focus:ring-0 p-0 resize-none"
          />

          <div className="border-t border-zinc-200" />

          <Controller
            name="content"
            control={control}
            render={({ field }) => (
              <RichEditor
                content={contentValue}
                textareaProps={register('content')}
                placeholder="Write your post content here..."
              />
            )}
          />

          {/* SEO */}
          <div className="bg-white border border-zinc-200 rounded-xl overflow-hidden">
            <button
              type="button"
              onClick={() => setSeoOpen(!seoOpen)}
              className="w-full flex items-center justify-between px-6 py-4 text-left hover:bg-zinc-50 transition-colors"
            >
              <div>
                <p className="font-semibold text-zinc-900">SEO Settings</p>
                <p className="text-sm text-zinc-500 mt-0.5">Search engine & social optimization</p>
              </div>
              <ChevronDown className={`w-5 h-5 text-zinc-400 transition-transform ${seoOpen ? 'rotate-180' : ''}`} />
            </button>
            {seoOpen && (
              <div className="px-6 pb-6 border-t border-zinc-100">
                <div className="mt-6">
                  <SEOFields register={register} watch={watch} />
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Sidebar */}
        <div className="w-72 flex-shrink-0 space-y-4">
          <div className="bg-white border border-zinc-200 rounded-xl p-5">
            <p className="text-sm font-semibold text-zinc-900 mb-3">Status</p>
            <select
              {...register('status')}
              className="w-full px-3 py-2 text-sm border border-zinc-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-zinc-900 bg-zinc-50 text-zinc-900"
            >
              <option value="draft">Draft</option>
              <option value="published">Published</option>
              <option value="archived">Archived</option>
            </select>
            {post?.published_at && (
              <p className="text-xs text-zinc-400 mt-2">
                Published {format(new Date(post.published_at), 'MMM d, yyyy')}
              </p>
            )}
          </div>

          <div className="bg-white border border-zinc-200 rounded-xl p-5">
            <p className="text-sm font-semibold text-zinc-900 mb-3">URL Slug</p>
            <div className="flex items-center gap-1">
              <span className="text-xs text-zinc-400 flex-shrink-0">/blog/</span>
              <input
                {...register('slug')}
                className="flex-1 min-w-0 px-2 py-1.5 text-sm border border-zinc-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-zinc-900 bg-zinc-50 text-zinc-900"
              />
            </div>
            {errors.slug && <p className="text-red-500 text-xs mt-1">{errors.slug.message}</p>}
          </div>

          <div className="bg-white border border-zinc-200 rounded-xl p-5">
            <p className="text-sm font-semibold text-zinc-900 mb-3">Category</p>
            <select
              {...register('category')}
              className="w-full px-3 py-2 text-sm border border-zinc-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-zinc-900 bg-zinc-50 text-zinc-900"
            >
              {CATEGORIES.map(c => (
                <option key={c} value={c}>{c.replace('-', ' ')}</option>
              ))}
            </select>
          </div>

          <div className="bg-white border border-zinc-200 rounded-xl p-5">
            <p className="text-sm font-semibold text-zinc-900 mb-1">Tags</p>
            <p className="text-xs text-zinc-400 mb-3">Comma-separated</p>
            <input
              {...register('tags')}
              placeholder="geopolitics, investing, macro"
              className="w-full px-3 py-2 text-sm border border-zinc-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-zinc-900 bg-zinc-50 text-zinc-900"
            />
          </div>

          <div className="bg-white border border-zinc-200 rounded-xl p-5">
            <p className="text-sm font-semibold text-zinc-900 mb-3">Featured Image</p>
            <Controller
              name="featured_image"
              control={control}
              render={({ field }) => (
                <ImageUpload value={field.value} onChange={field.onChange} />
              )}
            />
          </div>

          <div className="bg-white border border-zinc-200 rounded-xl p-5 space-y-4">
            <div>
              <p className="text-sm font-semibold text-zinc-900 mb-2">Author</p>
              <input
                {...register('author')}
                className="w-full px-3 py-2 text-sm border border-zinc-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-zinc-900 bg-zinc-50 text-zinc-900"
              />
            </div>
            <div>
              <p className="text-sm font-semibold text-zinc-900 mb-2">Read Time (min)</p>
              <input
                {...register('read_time')}
                type="number"
                min={1}
                max={120}
                className="w-full px-3 py-2 text-sm border border-zinc-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-zinc-900 bg-zinc-50 text-zinc-900"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
