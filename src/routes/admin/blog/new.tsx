import { createFileRoute, useNavigate } from '@tanstack/react-router'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useForm, Controller } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useState } from 'react'
import { ArrowLeft, Save, Send, ChevronDown } from 'lucide-react'
import { supabase } from '@/lib/supabase'
import { RichEditor } from '@/components/admin/RichEditor'
import { SEOFields } from '@/components/admin/SEOFields'
import { ImageUpload } from '@/components/admin/ImageUpload'
import type { PostStatus } from '@/lib/types'

export const Route = createFileRoute('/admin/blog/new')({
  head: () => ({ meta: [{ title: 'New Post — GeoFinance Admin' }] }),
  component: NewPostPage,
})

const schema = z.object({
  title: z.string().min(1, 'Title is required'),
  slug: z.string().min(1, 'Slug is required').regex(/^[a-z0-9-]+$/, 'Slug must be lowercase letters, numbers, and hyphens only'),
  excerpt: z.string().max(300, 'Keep excerpt under 300 characters').optional().default(''),
  content: z.string().optional().default(''),
  featured_image: z.string().optional().default(''),
  category: z.string().optional().default('general'),
  tags: z.string().optional().default(''),
  status: z.enum(['draft', 'published', 'archived']).default('draft'),
  read_time: z.coerce.number().min(1).max(120).default(5),
  author: z.string().optional().default('GeoFinanced'),
  seo_title: z.string().optional().default(''),
  seo_description: z.string().max(160, 'Keep under 160 characters').optional().default(''),
  seo_keywords: z.string().optional().default(''),
  og_image: z.string().optional().default(''),
  canonical_url: z.string().optional().default(''),
})

type FormValues = z.infer<typeof schema>

const CATEGORIES = ['general', 'geopolitics', 'investing', 'money-macro', 'freedom']

function slugify(str: string) {
  return str.toLowerCase().replace(/[^a-z0-9\s-]/g, '').replace(/\s+/g, '-').replace(/-+/g, '-').trim()
}

function NewPostPage() {
  const navigate = useNavigate()
  const qc = useQueryClient()
  const [seoOpen, setSeoOpen] = useState(false)

  const { register, handleSubmit, control, watch, setValue, formState: { errors } } = useForm<FormValues>({
    resolver: zodResolver(schema) as any,
    defaultValues: {
      status: 'draft',
      read_time: 5,
      author: 'GeoFinanced',
      category: 'general',
      content: '',
      excerpt: '',
      tags: '',
    },
  })

  const mutation = useMutation({
    mutationFn: async (values: FormValues & { status: PostStatus }) => {
      const tags = values.tags ? values.tags.split(',').map(t => t.trim()).filter(Boolean) : []
      const { data, error } = await supabase.from('blog_posts').insert({
        ...values,
        tags,
        published_at: values.status === 'published' ? new Date().toISOString() : null,
      }).select().single()
      if (error) throw error
      return data
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['admin-posts'] })
      navigate({ to: '/admin/blog' })
    },
  })

  const onSave = handleSubmit((values) => mutation.mutate({ ...values, status: 'draft' }))
  const onPublish = handleSubmit((values) => mutation.mutate({ ...values, status: 'published' }))

  const titleValue = watch('title')
  const contentValue = watch('content') ?? ''
  const handleTitleBlur = () => {
    const currentSlug = watch('slug')
    if (!currentSlug && titleValue) {
      setValue('slug', slugify(titleValue))
    }
  }

  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-900">
      {/* Top bar */}
      <div className="sticky top-0 z-20 bg-white border-b border-zinc-200 px-6 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate({ to: '/admin/blog' })}
            className="p-2 text-zinc-500 hover:text-zinc-900 hover:bg-zinc-100 rounded-lg transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <span className="text-sm font-medium text-zinc-500">New Post</span>
        </div>
        <div className="flex items-center gap-2">
          {mutation.error && (
            <p className="text-red-500 text-sm">{(mutation.error as Error).message}</p>
          )}
          <button
            onClick={onSave}
            disabled={mutation.isPending}
            className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-zinc-700 bg-white border border-zinc-200 rounded-xl hover:bg-zinc-50 disabled:opacity-60"
          >
            <Save className="w-4 h-4" />
            Save Draft
          </button>
          <button
            onClick={onPublish}
            disabled={mutation.isPending}
            className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-zinc-900 rounded-xl hover:bg-zinc-800 disabled:opacity-60"
          >
            <Send className="w-4 h-4" />
            Publish
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8 flex gap-6">
        {/* Main editor */}
        <div className="flex-1 min-w-0 space-y-5">
          {/* Title */}
          <div>
            <input
              {...register('title')}
              onBlur={handleTitleBlur}
              placeholder="Post title..."
              className="w-full text-3xl font-bold text-zinc-900 placeholder-zinc-300 bg-transparent border-0 focus:outline-none focus:ring-0 p-0"
            />
            {errors.title && <p className="text-red-500 text-sm mt-1">{errors.title.message}</p>}
          </div>

          {/* Excerpt */}
          <div>
            <textarea
              {...register('excerpt')}
              rows={2}
              placeholder="Short excerpt shown in previews and RSS..."
              className="w-full text-base text-zinc-500 placeholder-zinc-300 bg-transparent border-0 focus:outline-none focus:ring-0 p-0 resize-none"
            />
            {errors.excerpt && <p className="text-red-500 text-sm">{errors.excerpt.message}</p>}
          </div>

          <div className="border-t border-zinc-200" />

          {/* Rich editor */}
          <Controller
            name="content"
            control={control}
            render={({ field }) => (
              <RichEditor
                content={contentValue}
                textareaProps={register('content')}
                placeholder="Start writing your post..."
              />
            )}
          />

          {/* SEO section */}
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

        {/* Right sidebar */}
        <div className="w-72 flex-shrink-0 space-y-4">
          {/* Status */}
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
          </div>

          {/* URL Slug */}
          <div className="bg-white border border-zinc-200 rounded-xl p-5">
            <p className="text-sm font-semibold text-zinc-900 mb-3">URL Slug</p>
            <div className="flex items-center gap-1">
              <span className="text-xs text-zinc-400 flex-shrink-0">/blog/</span>
              <input
                {...register('slug')}
                placeholder="post-slug"
                className="flex-1 min-w-0 px-2 py-1.5 text-sm border border-zinc-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-zinc-900 bg-zinc-50 text-zinc-900"
              />
            </div>
            {errors.slug && <p className="text-red-500 text-xs mt-1">{errors.slug.message}</p>}
          </div>

          {/* Category */}
          <div className="bg-white border border-zinc-200 rounded-xl p-5">
            <p className="text-sm font-semibold text-zinc-900 mb-3">Category</p>
            <select
              {...register('category')}
              className="w-full px-3 py-2 text-sm border border-zinc-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-zinc-900 bg-zinc-50 text-zinc-900 capitalize"
            >
              {CATEGORIES.map(c => (
                <option key={c} value={c} className="capitalize">{c.replace('-', ' ')}</option>
              ))}
            </select>
          </div>

          {/* Tags */}
          <div className="bg-white border border-zinc-200 rounded-xl p-5">
            <p className="text-sm font-semibold text-zinc-900 mb-1">Tags</p>
            <p className="text-xs text-zinc-400 mb-3">Comma-separated</p>
            <input
              {...register('tags')}
              placeholder="geopolitics, investing, macro"
              className="w-full px-3 py-2 text-sm border border-zinc-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-zinc-900 bg-zinc-50 text-zinc-900"
            />
          </div>

          {/* Featured Image */}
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

          {/* Author + Read time */}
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
