import { useEditor, EditorContent } from '@tiptap/react'
import StarterKit from '@tiptap/starter-kit'
import DOMPurify from 'dompurify'
import { readDocument, RICH_TEXT_PREFIX } from './noteText'

const editorClasses = 'min-h-40 rounded-b-xl border border-t-0 border-slate-200 px-4 py-3 text-sm text-slate-700 outline-none [&_p]:min-h-[1.4em] [&_h2]:text-xl [&_h2]:font-bold [&_ul]:list-disc [&_ol]:list-decimal [&_ul]:pl-6 [&_ol]:pl-6'

export default function RichTextNote({ value, onChange }) {
  const initialContent = readDocument(value) || { type: 'doc', content: (value || '').split('\n').map((line) => ({ type: 'paragraph', content: line ? [{ type: 'text', text: line }] : [] })) }
  const editor = useEditor({
    extensions: [StarterKit],
    content: initialContent,
    editorProps: { attributes: { class: editorClasses, 'aria-label': 'Note content', role: 'textbox', 'aria-multiline': 'true' } },
    onUpdate: ({ editor: current }) => onChange(RICH_TEXT_PREFIX + JSON.stringify(current.getJSON())),
  })

  if (!editor) return null
  const controls = [
    ['Bold', () => editor.chain().focus().toggleBold().run(), editor.isActive('bold')],
    ['Italic', () => editor.chain().focus().toggleItalic().run(), editor.isActive('italic')],
    ['Underline', () => editor.chain().focus().toggleUnderline().run(), editor.isActive('underline')],
    ['Heading', () => editor.chain().focus().toggleHeading({ level: 2 }).run(), editor.isActive('heading', { level: 2 })],
    ['Bullets', () => editor.chain().focus().toggleBulletList().run(), editor.isActive('bulletList')],
    ['Numbered', () => editor.chain().focus().toggleOrderedList().run(), editor.isActive('orderedList')],
  ]
  return <div><div className="flex flex-wrap gap-1 rounded-t-xl border border-slate-200 bg-slate-50 p-2">{controls.map(([label, action, active]) => <button key={label} type="button" onMouseDown={(event) => event.preventDefault()} onClick={action} aria-pressed={active} className={`rounded-lg px-2 py-1 text-xs font-semibold ${active ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-200'}`}>{label}</button>)}</div><EditorContent editor={editor} /></div>
}

export function RichTextView({ value }) {
  const document = readDocument(value)
  const editor = useEditor({ extensions: [StarterKit], content: document || '', editable: false })
  if (!document) return <p className="whitespace-pre-wrap">{value}</p>
  const html = editor ? DOMPurify.sanitize(editor.getHTML()) : ''
  return <div className="[&_h2]:text-xl [&_h2]:font-bold [&_ul]:list-disc [&_ol]:list-decimal [&_ul]:pl-6 [&_ol]:pl-6 [&_p]:min-h-[1.4em]" dangerouslySetInnerHTML={{ __html: html }} />
}
