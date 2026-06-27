import { useState, useRef } from 'react'
import { Upload, X, Image as ImageIcon, Loader2 } from 'lucide-react'
import { supabase } from '@/lib/supabase'
import { cn } from '@/lib/utils'

interface ImageUploadProps {
  value: string
  onChange: (url: string) => void
  label?: string
  hint?: string
}

export function ImageUpload({ value, onChange, label = 'Image', hint }: ImageUploadProps) {
  const [uploading, setUploading] = useState(false)
  const [error, setError] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)

  const handleFile = async (file: File) => {
    if (!file.type.startsWith('image/')) {
      setError('Please upload an image file')
      return
    }
    if (file.size > 5 * 1024 * 1024) {
      setError('Image must be under 5MB')
      return
    }

    setError('')
    setUploading(true)

    try {
      const ext = file.name.split('.').pop()
      const path = `${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`

      const { error: uploadError } = await supabase.storage
        .from('media')
        .upload(path, file, { contentType: file.type })

      if (uploadError) throw uploadError

      const { data } = supabase.storage.from('media').getPublicUrl(path)
      onChange(data.publicUrl)

      // Also record in media_files table
      await supabase.from('media_files').insert({
        filename: file.name,
        storage_path: path,
        public_url: data.publicUrl,
        alt_text: '',
        size: file.size,
        mime_type: file.type,
      })
    } catch (err) {
      setError('Upload failed. Check Supabase storage setup.')
      console.error(err)
    } finally {
      setUploading(false)
    }
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    const file = e.dataTransfer.files[0]
    if (file) handleFile(file)
  }

  return (
    <div>
      {label && <label className="block text-sm font-medium text-zinc-700 mb-1.5">{label}</label>}

      {value ? (
        <div className="relative group rounded-lg overflow-hidden border border-zinc-200">
          <img src={value} alt="" className="w-full h-40 object-cover" />
          <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
            <button
              type="button"
              onClick={() => inputRef.current?.click()}
              className="px-3 py-1.5 bg-white text-zinc-900 text-xs font-medium rounded-lg hover:bg-zinc-100"
            >
              Replace
            </button>
            <button
              type="button"
              onClick={() => onChange('')}
              className="p-1.5 bg-red-500 text-white rounded-lg hover:bg-red-600"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      ) : (
        <div
          onDrop={handleDrop}
          onDragOver={(e) => e.preventDefault()}
          onClick={() => !uploading && inputRef.current?.click()}
          className={cn(
            'border-2 border-dashed border-zinc-200 rounded-lg p-6 text-center cursor-pointer transition-colors hover:border-zinc-400 hover:bg-zinc-50',
            uploading && 'cursor-wait opacity-70'
          )}
        >
          {uploading ? (
            <div className="flex flex-col items-center gap-2">
              <Loader2 className="w-8 h-8 text-zinc-400 animate-spin" />
              <p className="text-sm text-zinc-500">Uploading...</p>
            </div>
          ) : (
            <div className="flex flex-col items-center gap-2">
              <div className="w-10 h-10 rounded-full bg-zinc-100 flex items-center justify-center">
                {value ? <ImageIcon className="w-5 h-5 text-zinc-400" /> : <Upload className="w-5 h-5 text-zinc-400" />}
              </div>
              <p className="text-sm text-zinc-600">Drop image or <span className="text-zinc-900 font-medium">click to upload</span></p>
              <p className="text-xs text-zinc-400">PNG, JPG, WebP up to 5MB</p>
            </div>
          )}
        </div>
      )}

      {/* URL input fallback */}
      <div className="mt-2">
        <input
          type="url"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Or paste image URL..."
          className="w-full px-3 py-2 text-xs border border-zinc-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-zinc-900 bg-white"
        />
      </div>

      {hint && <p className="text-xs text-zinc-400 mt-1">{hint}</p>}
      {error && <p className="text-xs text-red-500 mt-1">{error}</p>}

      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => { const f = e.target.files?.[0]; if (f) handleFile(f) }}
      />
    </div>
  )
}
