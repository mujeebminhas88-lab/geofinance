import { UseFormRegister, UseFormWatch } from 'react-hook-form'
import { cn } from '@/lib/utils'

interface SEOFieldsProps {
  register: UseFormRegister<any>
  watch: UseFormWatch<any>
  titleField?: string
}

export function SEOFields({ register, watch, titleField = 'seo_title' }: SEOFieldsProps) {
  const seoTitle = watch(titleField) as string
  const seoDescription = watch('seo_description') as string

  const titleLen = (seoTitle || '').length
  const descLen = (seoDescription || '').length

  return (
    <div className="space-y-5">
      <div>
        <div className="flex items-center justify-between mb-1.5">
          <label className="text-sm font-medium text-zinc-700">SEO Title</label>
          <span className={cn('text-xs', titleLen > 60 ? 'text-red-500' : titleLen > 50 ? 'text-amber-500' : 'text-zinc-400')}>
            {titleLen}/60
          </span>
        </div>
        <input
          {...register(titleField)}
          placeholder="Optimized title for search engines (leave blank to use post title)"
          className="w-full px-3 py-2 text-sm border border-zinc-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-zinc-900 bg-white"
        />
        <p className="text-xs text-zinc-400 mt-1">Ideal: 50–60 characters</p>
      </div>

      <div>
        <div className="flex items-center justify-between mb-1.5">
          <label className="text-sm font-medium text-zinc-700">Meta Description</label>
          <span className={cn('text-xs', descLen > 160 ? 'text-red-500' : descLen > 140 ? 'text-amber-500' : 'text-zinc-400')}>
            {descLen}/160
          </span>
        </div>
        <textarea
          {...register('seo_description')}
          rows={3}
          placeholder="Brief description for search engine results..."
          className="w-full px-3 py-2 text-sm border border-zinc-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-zinc-900 bg-white resize-none"
        />
        <p className="text-xs text-zinc-400 mt-1">Ideal: 140–160 characters</p>
      </div>

      <div>
        <label className="block text-sm font-medium text-zinc-700 mb-1.5">Keywords</label>
        <input
          {...register('seo_keywords')}
          placeholder="geopolitics, investing, sovereign wealth (comma-separated)"
          className="w-full px-3 py-2 text-sm border border-zinc-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-zinc-900 bg-white"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-zinc-700 mb-1.5">OG Image URL</label>
        <input
          {...register('og_image')}
          placeholder="https://... (overrides featured image for social sharing)"
          className="w-full px-3 py-2 text-sm border border-zinc-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-zinc-900 bg-white"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-zinc-700 mb-1.5">Canonical URL</label>
        <input
          {...register('canonical_url')}
          placeholder="https://... (leave blank to use post URL)"
          className="w-full px-3 py-2 text-sm border border-zinc-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-zinc-900 bg-white"
        />
      </div>

      {/* Live Google preview */}
      {(seoTitle || seoDescription) && (
        <div className="rounded-lg border border-zinc-200 p-4 bg-white">
          <p className="text-xs text-zinc-500 mb-3 font-medium uppercase tracking-wide">Search Preview</p>
          <div className="space-y-1">
            <p className="text-[#1a0dab] text-lg leading-tight hover:underline cursor-pointer truncate">
              {seoTitle || 'Post title here'}
            </p>
            <p className="text-[#006621] text-sm">geofinancepulse.com › blog</p>
            <p className="text-sm text-zinc-600 line-clamp-2">
              {seoDescription || 'Meta description will appear here...'}
            </p>
          </div>
        </div>
      )}
    </div>
  )
}
