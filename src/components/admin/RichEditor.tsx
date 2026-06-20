import { useEditor, EditorContent } from '@tiptap/react'
import StarterKit from '@tiptap/starter-kit'
import Link from '@tiptap/extension-link'
import Image from '@tiptap/extension-image'
import Placeholder from '@tiptap/extension-placeholder'
import TextAlign from '@tiptap/extension-text-align'
import Highlight from '@tiptap/extension-highlight'
import CharacterCount from '@tiptap/extension-character-count'
import { useEffect, useState, useCallback } from 'react'
import {
  Bold, Italic, Strikethrough, Code, Link2, List, ListOrdered,
  Quote, Undo, Redo, AlignLeft, AlignCenter, AlignRight,
  Heading1, Heading2, Heading3, Minus, Image as ImageIcon,
  Highlighter, Code2, FileCode, Eye
} from 'lucide-react'
import { cn } from '@/lib/utils'

interface RichEditorProps {
  content: string
  onChange: (html: string) => void
  placeholder?: string
}

function ToolbarButton({
  onClick,
  active,
  disabled,
  title,
  children,
}: {
  onClick: () => void
  active?: boolean
  disabled?: boolean
  title: string
  children: React.ReactNode
}) {
  return (
    <button
      type="button"
      onMouseDown={(e) => { e.preventDefault(); onClick() }}
      disabled={disabled}
      title={title}
      className={cn(
        'p-1.5 rounded transition-colors',
        active ? 'bg-zinc-200 text-zinc-900' : 'text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900',
        disabled && 'opacity-40 cursor-not-allowed'
      )}
    >
      {children}
    </button>
  )
}

function Divider() {
  return <div className="w-px h-5 bg-zinc-200 mx-1" />
}

export function RichEditor({ content, onChange, placeholder = 'Start writing...' }: RichEditorProps) {
  const [isMounted, setIsMounted] = useState(false)
  const [isHtmlMode, setIsHtmlMode] = useState(false)
  const [rawHtml, setRawHtml] = useState(content || '')

  useEffect(() => { setIsMounted(true) }, [])

  const editor = useEditor({
    extensions: [
      StarterKit.configure({
        bulletList: { keepMarks: true },
        orderedList: { keepMarks: true },
      }),
      Link.configure({ openOnClick: false, HTMLAttributes: { class: 'text-amber-600 underline' } }),
      Image.configure({ inline: false, allowBase64: true }),
      Placeholder.configure({ placeholder }),
      TextAlign.configure({ types: ['heading', 'paragraph'] }),
      Highlight.configure({ multicolor: false }),
      CharacterCount,
    ],
    content,
    onUpdate: ({ editor }) => {
      const html = editor.getHTML()
      setRawHtml(html)
      onChange(html)
    },
    editorProps: {
      attributes: {
        // Enforces high contrast black/dark grey text inside the editor canvas panel
        class: 'prose prose-zinc max-w-none min-h-[400px] px-6 py-5 focus:outline-none text-zinc-900 prose-headings:text-zinc-900 prose-p:text-zinc-800 prose-strong:text-zinc-900 prose-ul:text-zinc-800 prose-ol:text-zinc-800',
      },
    },
  })

  // Synchronize internal state when content changes from OUTSIDE this component
  // (e.g. loading an existing post into the form). This must NOT run while the
  // user is actively editing in HTML Source mode — otherwise every keystroke/paste
  // gets parsed through Tiptap's schema, which silently strips any tag or attribute
  // it doesn't recognize (style blocks, div+class markup, custom layout HTML, etc.)
  useEffect(() => {
    if (isHtmlMode) return
    if (editor && content !== editor.getHTML()) {
      editor.commands.setContent(content, false)
      setRawHtml(content || '')
    }
  }, [content, editor, isHtmlMode])

  const handleHtmlChange = (val: string) => {
    setRawHtml(val)
    onChange(val)
    // Do NOT call editor.commands.setContent() here. Stay raw while in HTML mode.
  }

  const toggleMode = () => {
    if (isHtmlMode && editor) {
      editor.commands.setContent(rawHtml, false)
    }
    setIsHtmlMode(!isHtmlMode)
  }

  const addLink = useCallback(() => {
    if (!editor) return
    const url = window.prompt('Enter URL:')
    if (!url) return
    if (editor.state.selection.empty) {
      editor.chain().focus().insertContent(`<a href="${url}">${url}</a>`).run()
    } else {
      editor.chain().focus().setLink({ href: url }).run()
    }
  }, [editor])

  const addImage = useCallback(() => {
    if (!editor) return
    const url = window.prompt('Enter image URL:')
    if (url) editor.chain().focus().setImage({ src: url }).run()
  }, [editor])

  if (!isMounted) {
    return <div className="border border-zinc-200 rounded-xl h-64 animate-pulse bg-zinc-50" />
  }

  return (
    <div className="border border-zinc-200 rounded-xl overflow-hidden bg-white focus-within:border-zinc-400 transition-colors">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center gap-0.5 px-3 py-2 border-b border-zinc-100 bg-zinc-50 sticky top-0 z-10">

        {/* Toggle Mode Button */}
        <button
          type="button"
          onClick={toggleMode}
          title={isHtmlMode ? "Switch to Rich Text Mode" : "Switch to HTML Code Mode"}
          className="flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold rounded bg-zinc-900 text-white hover:bg-zinc-800 transition-colors mr-2"
        >
          {isHtmlMode ? (
            <>
              <Eye className="w-3.5 h-3.5" />
              Rich Text
            </>
          ) : (
            <>
              <FileCode className="w-3.5 h-3.5" />
              HTML Source
            </>
          )}
        </button>

        <Divider />

        {!isHtmlMode ? (
          <>
            <ToolbarButton title="Undo" onClick={() => editor?.chain().focus().undo().run()} disabled={!editor?.can().undo()}>
              <Undo className="w-4 h-4" />
            </ToolbarButton>
            <ToolbarButton title="Redo" onClick={() => editor?.chain().focus().redo().run()} disabled={!editor?.can().redo()}>
              <Redo className="w-4 h-4" />
            </ToolbarButton>

            <Divider />

            <ToolbarButton title="Heading 1" active={editor?.isActive('heading', { level: 1 })} onClick={() => editor?.chain().focus().toggleHeading({ level: 1 }).run()}>
              <Heading1 className="w-4 h-4" />
            </ToolbarButton>
            <ToolbarButton title="Heading 2" active={editor?.isActive('heading', { level: 2 })} onClick={() => editor?.chain().focus().toggleHeading({ level: 2 }).run()}>
              <Heading2 className="w-4 h-4" />
            </ToolbarButton>
            <ToolbarButton title="Heading 3" active={editor?.isActive('heading', { level: 3 })} onClick={() => editor?.chain().focus().toggleHeading({ level: 3 }).run()}>
              <Heading3 className="w-4 h-4" />
            </ToolbarButton>

            <Divider />

            <ToolbarButton title="Bold" active={editor?.isActive('bold')} onClick={() => editor?.chain().focus().toggleBold().run()}>
              <Bold className="w-4 h-4" />
            </ToolbarButton>
            <ToolbarButton title="Italic" active={editor?.isActive('italic')} onClick={() => editor?.chain().focus().toggleItalic().run()}>
              <Italic className="w-4 h-4" />
            </ToolbarButton>
            <ToolbarButton title="Strikethrough" active={editor?.isActive('strike')} onClick={() => editor?.chain().focus().toggleStrike().run()}>
              <Strikethrough className="w-4 h-4" />
            </ToolbarButton>
            <ToolbarButton title="Highlight" active={editor?.isActive('highlight')} onClick={() => editor?.chain().focus().toggleHighlight().run()}>
              <Highlighter className="w-4 h-4" />
            </ToolbarButton>
            <ToolbarButton title="Inline Code" active={editor?.isActive('code')} onClick={() => editor?.chain().focus().toggleCode().run()}>
              <Code className="w-4 h-4" />
            </ToolbarButton>

            <Divider />

            <ToolbarButton title="Bullet List" active={editor?.isActive('bulletList')} onClick={() => editor?.chain().focus().toggleBulletList().run()}>
              <List className="w-4 h-4" />
            </ToolbarButton>
            <ToolbarButton title="Numbered List" active={editor?.isActive('orderedList')} onClick={() => editor?.chain().focus().toggleOrderedList().run()}>
              <ListOrdered className="w-4 h-4" />
            </ToolbarButton>
            <ToolbarButton title="Blockquote" active={editor?.isActive('blockquote')} onClick={() => editor?.chain().focus().toggleBlockquote().run()}>
              <Quote className="w-4 h-4" />
            </ToolbarButton>
            <ToolbarButton title="Code Block" active={editor?.isActive('codeBlock')} onClick={() => editor?.chain().focus().toggleCodeBlock().run()}>
              <Code2 className="w-4 h-4" />
            </ToolbarButton>
            <ToolbarButton title="Horizontal Rule" onClick={() => editor?.chain().focus().setHorizontalRule().run()}>
              <Minus className="w-4 h-4" />
            </ToolbarButton>

            <Divider />

            <ToolbarButton title="Align Left" active={editor?.isActive({ textAlign: 'left' })} onClick={() => editor?.chain().focus().setTextAlign('left').run()}>
              <AlignLeft className="w-4 h-4" />
            </ToolbarButton>
            <ToolbarButton title="Align Center" active={editor?.isActive({ textAlign: 'center' })} onClick={() => editor?.chain().focus().setTextAlign('center').run()}>
              <AlignCenter className="w-4 h-4" />
            </ToolbarButton>
            <ToolbarButton title="Align Right" active={editor?.isActive({ textAlign: 'right' })} onClick={() => editor?.chain().focus().setTextAlign('right').run()}>
              <AlignRight className="w-4 h-4" />
            </ToolbarButton>

            <Divider />

            <ToolbarButton title="Add Link" active={editor?.isActive('link')} onClick={addLink}>
              <Link2 className="w-4 h-4" />
            </ToolbarButton>
            <ToolbarButton title="Add Image" onClick={addImage}>
              <ImageIcon className="w-4 h-4" />
            </ToolbarButton>
          </>
        ) : (
          <span className="text-xs text-zinc-400 italic px-2">Editing Raw HTML Source Code</span>
        )}

        <div className="ml-auto text-xs text-zinc-400">
          {editor?.storage.characterCount.words()} words
        </div>
      </div>

      {/* Editor Content Area Toggle */}
      {isHtmlMode ? (
        <textarea
          value={rawHtml}
          onChange={(e) => handleHtmlChange(e.target.value)}
          placeholder="Paste or write raw HTML markup here..."
          className="w-full min-h-[400px] px-6 py-5 font-mono text-sm bg-zinc-950 text-emerald-400 focus:outline-none resize-y"
        />
      ) : (
        <EditorContent editor={editor} />
      )}
    </div>
  )
}
