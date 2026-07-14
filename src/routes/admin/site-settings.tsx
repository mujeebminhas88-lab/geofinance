import { createFileRoute } from '@tanstack/react-router'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { useForm, Controller } from 'react-hook-form'
import { useState, useEffect } from 'react'
import { Save, Loader2, CheckCircle, Globe, Search, LayoutTemplate } from 'lucide-react'
import { supabase } from '@/lib/supabase'
import { ImageUpload } from '@/components/admin/ImageUpload'
import type { HomepageSettings, SeoSettings } from '@/lib/types'

export const Route = createFileRoute('/admin/site-settings')({
  head: () => ({ meta: [{ title: 'Site Settings — GeoFinance Admin' }] }),
  component: SiteSettingsPage,
})

const TABS = [
  { id: 'homepage', label: 'Homepage', icon: LayoutTemplate },
  { id: 'seo', label: 'Global SEO', icon: Search },
]

function useSetting<T>(key: string) {
  return useQuery({
    queryKey: ['setting', key],
    queryFn: async () => {
      const { data } = await supabase.from('site_settings').select('value').eq('key', key).single()
      return (data?.value ?? {}) as T
    },
  })
}

function SiteSettingsPage() {
  const [activeTab, setActiveTab] = useState('homepage')
  const [saved, setSaved] = useState('')

  const showSaved = (key: string) => {
    setSaved(key)
    setTimeout(() => setSaved(''), 2500)
  }

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-zinc-900">Site Settings</h1>
        <p className="text-zinc-500 mt-1">Control your website's content and SEO settings</p>
      </div>

      <div className="flex gap-6">
        {/* Tab nav */}
        <div className="w-48 flex-shrink-0 space-y-1">
          {TABS.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setActiveTab(id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                activeTab === id
                  ? 'bg-zinc-900 text-white'
                  : 'text-zinc-600 hover:text-zinc-900 hover:bg-zinc-100'
              }`}
            >
              <Icon className="w-4 h-4" />
              {label}
            </button>
          ))}
        </div>

        {/* Tab content */}
        <div className="flex-1 min-w-0">
          {activeTab === 'homepage' && (
            <HomepageTab onSaved={() => showSaved('homepage')} saved={saved === 'homepage'} />
          )}
          {activeTab === 'seo' && (
            <SEOTab onSaved={() => showSaved('seo')} saved={saved === 'seo'} />
          )}
        </div>
      </div>
    </div>
  )
}

function HomepageTab({ onSaved, saved }: { onSaved: () => void; saved: boolean }) {
  const qc = useQueryClient()
  const { data, isLoading } = useSetting<HomepageSettings>('homepage')

  const { register, handleSubmit, control, reset } = useForm<HomepageSettings>()

  useEffect(() => {
    if (data) reset(data)
  }, [data, reset])

  const mutation = useMutation({
    mutationFn: async (values: HomepageSettings) => {
      const { error } = await supabase.from('site_settings').upsert({ key: 'homepage', value: values })
      if (error) throw error
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['setting', 'homepage'] })
      qc.invalidateQueries({ queryKey: ['homepage-settings'] })
      onSaved()
    },
  })

  if (isLoading) return <div className="h-64 flex items-center justify-center"><Loader2 className="animate-spin text-zinc-400 w-8 h-8" /></div>

  return (
    <form onSubmit={handleSubmit((v) => mutation.mutate(v))} className="space-y-6">
      <div className="bg-white border border-zinc-200 rounded-xl p-6">
        <h2 className="font-semibold text-zinc-900 mb-1">Hero Section</h2>
        <p className="text-sm text-zinc-500 mb-6">The main banner on your homepage</p>

        <div className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-zinc-700 mb-1.5">Headline</label>
            <input
              {...register('hero.headline')}
              className="w-full px-3 py-2.5 text-sm border border-zinc-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-zinc-900 bg-white"
             placeholder="Cross-Border Finance & Macro Intelligence"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-zinc-700 mb-1.5">Tagline / Subheadline</label>
            <textarea
              {...register('hero.tagline')}
              rows={3}
              className="w-full px-3 py-2.5 text-sm border border-zinc-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-zinc-900 bg-white resize-none"
              placeholder="Independent analysis on geopolitics, sovereign wealth, and global monetary systems."
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-zinc-700 mb-1.5">CTA Button Text</label>
            <input
              {...register('hero.cta_text')}
              className="w-full px-3 py-2.5 text-sm border border-zinc-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-zinc-900 bg-white"
              placeholder="Join Briefing"
            />
          </div>
          <Controller
            name="hero.image"
            control={control}
            render={({ field }) => (
              <ImageUpload
                value={field.value ?? ''}
                onChange={field.onChange}
                label="Hero Image"
                hint="Shown in the right column of the hero section"
              />
            )}
          />
        </div>
      </div>

      <SaveBar saving={mutation.isPending} saved={saved} error={mutation.error as Error | null} />
    </form>
  )
}

function SEOTab({ onSaved, saved }: { onSaved: () => void; saved: boolean }) {
  const qc = useQueryClient()
  const { data, isLoading } = useSetting<SeoSettings>('seo')
  const { register, handleSubmit, control, reset, watch } = useForm<SeoSettings>()

  useEffect(() => {
    if (data) reset(data)
  }, [data, reset])

  const mutation = useMutation({
    mutationFn: async (values: SeoSettings) => {
      const { error } = await supabase.from('site_settings').upsert({ key: 'seo', value: values })
      if (error) throw error
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['setting', 'seo'] })
      onSaved()
    },
  })

  const siteTitle = watch('site_title') ?? ''
  const description = watch('description') ?? ''

  if (isLoading) return <div className="h-64 flex items-center justify-center"><Loader2 className="animate-spin text-zinc-400 w-8 h-8" /></div>

  return (
    <form onSubmit={handleSubmit((v) => mutation.mutate(v))} className="space-y-6">
      <div className="bg-white border border-zinc-200 rounded-xl p-6">
        <h2 className="font-semibold text-zinc-900 mb-1">Global SEO</h2>
        <p className="text-sm text-zinc-500 mb-6">These defaults apply to all pages unless overridden per-post</p>

        <div className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-zinc-700 mb-1.5">Site Title</label>
            <input
              {...register('site_title')}
              className="w-full px-3 py-2.5 text-sm border border-zinc-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-zinc-900 bg-white"
              placeholder="GeoFinance Pulse"
            />
          </div>
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="text-sm font-medium text-zinc-700">Default Description</label>
              <span className={`text-xs ${description.length > 160 ? 'text-red-500' : 'text-zinc-400'}`}>
                {description.length}/160
              </span>
            </div>
            <textarea
              {...register('description')}
              rows={3}
              className="w-full px-3 py-2.5 text-sm border border-zinc-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-zinc-900 bg-white resize-none"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-zinc-700 mb-1.5">Default Keywords</label>
            <input
              {...register('keywords')}
              className="w-full px-3 py-2.5 text-sm border border-zinc-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-zinc-900 bg-white"
              placeholder="geopolitics, investing, sovereign wealth"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-zinc-700 mb-1.5">Twitter Handle</label>
            <div className="flex items-center gap-2">
              <span className="text-sm text-zinc-400">@</span>
              <input
                {...register('twitter_handle')}
                className="flex-1 px-3 py-2.5 text-sm border border-zinc-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-zinc-900 bg-white"
                placeholder="geofinancepulse"
              />
            </div>
          </div>
          <Controller
            name="og_image"
            control={control}
            render={({ field }) => (
              <ImageUpload
                value={field.value ?? ''}
                onChange={field.onChange}
                label="Default OG Image"
                hint="Used as fallback social sharing image for all pages"
              />
            )}
          />
        </div>
      </div>

      {/* Live preview */}
      {(siteTitle || description) && (
        <div className="bg-white border border-zinc-200 rounded-xl p-6">
          <p className="text-sm font-semibold text-zinc-900 mb-4 flex items-center gap-2">
            <Globe className="w-4 h-4" /> Search Preview
          </p>
          <div className="space-y-1">
            <p className="text-[#1a0dab] text-lg hover:underline cursor-pointer">{siteTitle}</p>
            <p className="text-[#006621] text-sm">geofinanced.com</p>
            <p className="text-sm text-zinc-600">{description}</p>
          </div>
        </div>
      )}

      <SaveBar saving={mutation.isPending} saved={saved} error={mutation.error as Error | null} />
    </form>
  )
}

function SaveBar({ saving, saved, error }: { saving: boolean; saved: boolean; error: Error | null }) {
  return (
    <div className="flex items-center gap-3">
      <button
        type="submit"
        disabled={saving}
        className="flex items-center gap-2 px-5 py-2.5 bg-zinc-900 text-white text-sm font-medium rounded-xl hover:bg-zinc-800 disabled:opacity-60"
      >
        {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
        Save Changes
      </button>
      {saved && (
        <div className="flex items-center gap-1.5 text-emerald-600 text-sm font-medium">
          <CheckCircle className="w-4 h-4" /> Saved
        </div>
      )}
      {error && <p className="text-red-500 text-sm">{error.message}</p>}
    </div>
  )
}
