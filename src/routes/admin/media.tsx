import { createFileRoute } from '@tanstack/react-router'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { useState, useRef } from 'react'
import { Upload, Trash2, Copy, Check, Loader2, Image as ImageIcon } from 'lucide-react'
import { supabase } from '@/lib/supabase'
import { format } from 'date-fns'
import type { MediaFile } from '@/lib/types'

export const Route = createFileRoute('/admin/media')({
  head: () => ({ meta: [{ title: 'Media Library — GeoFinance Admin' }] }),
  component: MediaPage,
})

function formatBytes(bytes: number) {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}

function MediaPage() {
  const qc = useQueryClient()
  const inputRef = useRef<HTMLInputElement>(null)
  const [uploading, setUploading] = useState(false)
  const [copiedId, setCopiedId] = useState('')
  const [selectedFile, setSelectedFile] = useState<MediaFile | null>(null)

  const { data: files, isLoading } = useQuery({
    queryKey: ['media-files'],
    queryFn: async () => {
      const { data } = await supabase.from('media_files').select('*').order('created_at', { ascending: false })
      return (data ?? []) as MediaFile[]
    },
  })

  const deleteMutation = useMutation({
    mutationFn: async (file: MediaFile) => {
      await supabase.storage.from('media').remove([file.storage_path])
      await supabase.from('media_files').delete().eq('id', file.id)
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['media-files'] })
      setSelectedFile(null)
    },
  })

  const handleUpload = async (files: FileList) => {
    setUploading(true)
    for (const file of Array.from(files)) {
      if (!file.type.startsWith('image/')) continue
      const ext = file.name.split('.').pop()
      const path = `${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`
      const { error } = await supabase.storage.from('media').upload(path, file)
      if (!error) {
        const { data } = supabase.storage.from('media').getPublicUrl(path)
        await supabase.from('media_files').insert({
          filename: file.name,
          storage_path: path,
          public_url: data.publicUrl,
          alt_text: '',
          size: file.size,
          mime_type: file.type,
        })
      }
    }
    setUploading(false)
    qc.invalidateQueries({ queryKey: ['media-files'] })
  }

  const copyUrl = (file: MediaFile) => {
    navigator.clipboard.writeText(file.public_url)
    setCopiedId(file.id)
    setTimeout(() => setCopiedId(''), 2000)
  }

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-zinc-900">Media Library</h1>
          <p className="text-zinc-500 mt-1">{files?.length ?? 0} files</p>
        </div>
        <button
          onClick={() => inputRef.current?.click()}
          disabled={uploading}
          className="flex items-center gap-2 px-4 py-2.5 bg-zinc-900 text-white text-sm font-medium rounded-xl hover:bg-zinc-800 disabled:opacity-60"
        >
          {uploading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Upload className="w-4 h-4" />}
          {uploading ? 'Uploading...' : 'Upload Images'}
        </button>
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          multiple
          className="hidden"
          onChange={(e) => { if (e.target.files?.length) handleUpload(e.target.files) }}
        />
      </div>

      {/* Drop zone */}
      <div
        onDrop={(e) => { e.preventDefault(); if (e.dataTransfer.files.length) handleUpload(e.dataTransfer.files) }}
        onDragOver={(e) => e.preventDefault()}
        className="border-2 border-dashed border-zinc-200 rounded-xl p-8 text-center mb-6 hover:border-zinc-400 transition-colors cursor-pointer"
        onClick={() => inputRef.current?.click()}
      >
        <Upload className="w-8 h-8 text-zinc-300 mx-auto mb-2" />
        <p className="text-sm text-zinc-500">Drag and drop images here, or click to browse</p>
        <p className="text-xs text-zinc-400 mt-1">PNG, JPG, WebP, GIF up to 5MB each</p>
      </div>

      {isLoading ? (
        <div className="flex items-center justify-center h-48">
          <Loader2 className="w-8 h-8 animate-spin text-zinc-400" />
        </div>
      ) : !files || files.length === 0 ? (
        <div className="text-center py-16">
          <ImageIcon className="w-12 h-12 text-zinc-200 mx-auto mb-4" />
          <p className="text-zinc-500 font-medium">No files yet</p>
          <p className="text-zinc-400 text-sm mt-1">Upload your first image to get started</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3">
          {files.map((file) => (
            <div
              key={file.id}
              onClick={() => setSelectedFile(selectedFile?.id === file.id ? null : file)}
              className={`group relative aspect-square rounded-xl overflow-hidden border-2 cursor-pointer transition-all ${
                selectedFile?.id === file.id ? 'border-zinc-900' : 'border-transparent hover:border-zinc-200'
              }`}
            >
              <img src={file.public_url} alt={file.alt_text || file.filename} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                <button
                  onClick={(e) => { e.stopPropagation(); copyUrl(file) }}
                  className="p-2 bg-white rounded-lg hover:bg-zinc-100 transition-colors"
                  title="Copy URL"
                >
                  {copiedId === file.id ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5 text-zinc-700" />}
                </button>
                <button
                  onClick={(e) => { e.stopPropagation(); if (confirm('Delete this file?')) deleteMutation.mutate(file) }}
                  className="p-2 bg-red-500 rounded-lg hover:bg-red-600 transition-colors"
                  title="Delete"
                >
                  <Trash2 className="w-3.5 h-3.5 text-white" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Selected file details */}
      {selectedFile && (
        <div className="fixed bottom-6 right-6 w-80 bg-white border border-zinc-200 rounded-xl shadow-xl p-5 z-30">
          <div className="flex items-start justify-between mb-4">
            <p className="text-sm font-semibold text-zinc-900 truncate pr-4">{selectedFile.filename}</p>
            <button onClick={() => setSelectedFile(null)} className="text-zinc-400 hover:text-zinc-700 flex-shrink-0">×</button>
          </div>
          <img src={selectedFile.public_url} alt="" className="w-full h-40 object-cover rounded-lg mb-4" />
          <div className="space-y-1.5 text-sm text-zinc-600 mb-4">
            <p><span className="text-zinc-400">Size:</span> {formatBytes(selectedFile.size)}</p>
            <p><span className="text-zinc-400">Type:</span> {selectedFile.mime_type}</p>
            <p><span className="text-zinc-400">Uploaded:</span> {format(new Date(selectedFile.created_at), 'MMM d, yyyy')}</p>
          </div>
          <div className="flex items-center gap-2">
            <input
              value={selectedFile.public_url}
              readOnly
              className="flex-1 px-2 py-1.5 text-xs border border-zinc-200 rounded-lg bg-zinc-50 truncate"
            />
            <button
              onClick={() => copyUrl(selectedFile)}
              className="flex-shrink-0 flex items-center gap-1.5 px-3 py-1.5 bg-zinc-900 text-white text-xs font-medium rounded-lg hover:bg-zinc-800"
            >
              {copiedId === selectedFile.id ? <><Check className="w-3 h-3" /> Copied</> : <><Copy className="w-3 h-3" /> Copy URL</>}
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
