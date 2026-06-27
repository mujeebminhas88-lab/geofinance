import { FileCode } from 'lucide-react'
import type { ChangeEvent, Ref, TextareaHTMLAttributes } from 'react'

type RawTextareaProps = Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, 'className' | 'placeholder'> & {
  ref?: Ref<HTMLTextAreaElement>
}

interface RichEditorProps {
  content?: string
  onChange?: (html: string) => void
  placeholder?: string
  textareaProps?: RawTextareaProps
}

/**
 * Raw HTML editor. No rich-text layer, no Tiptap, no parsing of any kind.
 * Whatever you type or paste here is exactly what gets saved to Supabase
 * and exactly what gets rendered via dangerouslySetInnerHTML in $slug.tsx.
 *
 * We deliberately removed the old Tiptap-based rich text / HTML toggle.
 * That editor parsed pasted HTML through its own schema (StarterKit, Link,
 * Image, etc.) and silently stripped any tag or attribute it didn't
 * recognize — including <style> blocks, <div class="..."> layout markup,
 * tables, and custom components. There is no safe way to keep a WYSIWYG
 * mode AND guarantee full custom HTML survives untouched, so this editor
 * is HTML-only by design.
 */
export function RichEditor({ content, onChange, placeholder = 'Paste your full HTML here...', textareaProps }: RichEditorProps) {
  const value = content || ''

  const handleChange = (val: string) => {
    onChange?.(val)
  }

  const inputProps = textareaProps
    ? {
        ...textareaProps,
        onChange: (event: ChangeEvent<HTMLTextAreaElement>) => {
          textareaProps.onChange?.(event)
        },
      }
    : {
        value,
        onChange: (event: ChangeEvent<HTMLTextAreaElement>) => handleChange(event.target.value),
      }

  return (
    <div className="border border-zinc-200 rounded-xl overflow-hidden bg-white focus-within:border-zinc-400 transition-colors">
      {/* Header bar */}
      <div className="flex items-center gap-2 px-3 py-2 border-b border-zinc-100 bg-zinc-50">
        <FileCode className="w-3.5 h-3.5 text-zinc-500" />
        <span className="text-xs font-semibold text-zinc-600">HTML Source</span>
        <span className="ml-auto text-xs text-zinc-400">
          {value.trim() ? `${value.trim().split(/\s+/).length} words` : '0 words'}
        </span>
      </div>

      {/* Raw HTML textarea — the only input. No WYSIWYG, no parsing. */}
      <textarea
        {...inputProps}
        placeholder={placeholder}
        spellCheck={false}
        className="w-full min-h-[500px] px-6 py-5 font-mono text-sm bg-zinc-950 text-emerald-400 focus:outline-none resize-y"
      />
    </div>
  )
}
