import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import DOMPurify from "dompurify";
import { readDocument, RICH_TEXT_PREFIX } from "./noteText";

const editorStyle =
  "min-h-40 rounded-b-xl border border-t-0 border-slate-200 px-4 py-3 text-sm text-slate-700 outline-none [&_p]:min-h-[1.4em] [&_h2]:text-xl [&_h2]:font-bold [&_ul]:list-disc [&_ol]:list-decimal [&_ul]:pl-6 [&_ol]:pl-6";

export default function RichTextNote({ value, onChange }) {
  let content = readDocument(value);

  if (!content) {
    content = {
      type: "doc",
      content: (value || "").split("\n").map((line) => ({
        type: "paragraph",
        content: line ? [{ type: "text", text: line }] : [],
      })),
    };
  }

  const editor = useEditor({
    extensions: [StarterKit],
    content: content,

    editorProps: {
      attributes: {
        class: editorStyle,
        "aria-label": "Note content",
        role: "textbox",
        "aria-multiline": "true",
      },
    },

    onUpdate: ({ editor }) => {
      const text = JSON.stringify(editor.getJSON());
      onChange(RICH_TEXT_PREFIX + text);
    },
  });

  if (!editor) return null;

  return (
    <div>
      <div className="flex flex-wrap gap-1 rounded-t-xl border border-slate-200 bg-slate-50 p-2">
        <button
          type="button"
          onMouseDown={(e) => e.preventDefault()}
          onClick={() => editor.chain().focus().toggleBold().run()}
          aria-pressed={editor.isActive("bold")}
          className={`rounded-lg px-2 py-1 text-xs font-semibold ${
            editor.isActive("bold")
              ? "bg-slate-900 text-white"
              : "text-slate-600 hover:bg-slate-200"
          }`}
        >
          Bold
        </button>

        <button
          type="button"
          onMouseDown={(e) => e.preventDefault()}
          onClick={() => editor.chain().focus().toggleItalic().run()}
          aria-pressed={editor.isActive("italic")}
          className={`rounded-lg px-2 py-1 text-xs font-semibold ${
            editor.isActive("italic")
              ? "bg-slate-900 text-white"
              : "text-slate-600 hover:bg-slate-200"
          }`}
        >
          Italic
        </button>

        <button
          type="button"
          onMouseDown={(e) => e.preventDefault()}
          onClick={() => editor.chain().focus().toggleUnderline().run()}
          aria-pressed={editor.isActive("underline")}
          className={`rounded-lg px-2 py-1 text-xs font-semibold ${
            editor.isActive("underline")
              ? "bg-slate-900 text-white"
              : "text-slate-600 hover:bg-slate-200"
          }`}
        >
          Underline
        </button>

        <button
          type="button"
          onMouseDown={(e) => e.preventDefault()}
          onClick={() =>
            editor.chain().focus().toggleHeading({ level: 2 }).run()
          }
          aria-pressed={editor.isActive("heading", { level: 2 })}
          className={`rounded-lg px-2 py-1 text-xs font-semibold ${
            editor.isActive("heading", { level: 2 })
              ? "bg-slate-900 text-white"
              : "text-slate-600 hover:bg-slate-200"
          }`}
        >
          Heading
        </button>

        <button
          type="button"
          onMouseDown={(e) => e.preventDefault()}
          onClick={() => editor.chain().focus().toggleBulletList().run()}
          aria-pressed={editor.isActive("bulletList")}
          className={`rounded-lg px-2 py-1 text-xs font-semibold ${
            editor.isActive("bulletList")
              ? "bg-slate-900 text-white"
              : "text-slate-600 hover:bg-slate-200"
          }`}
        >
          Bullets
        </button>

        <button
          type="button"
          onMouseDown={(e) => e.preventDefault()}
          onClick={() => editor.chain().focus().toggleOrderedList().run()}
          aria-pressed={editor.isActive("orderedList")}
          className={`rounded-lg px-2 py-1 text-xs font-semibold ${
            editor.isActive("orderedList")
              ? "bg-slate-900 text-white"
              : "text-slate-600 hover:bg-slate-200"
          }`}
        >
          Numbered
        </button>
      </div>

      <EditorContent editor={editor} />
    </div>
  );
}

export function RichTextView({ value }) {
  const document = readDocument(value);

  const editor = useEditor({
    extensions: [StarterKit],
    content: document || "",
    editable: false,
  });

  if (!document) {
    return <p className="whitespace-pre-wrap">{value}</p>;
  }

  const html = editor ? DOMPurify.sanitize(editor.getHTML()) : "";

  return (
    <div
      className="[&_h2]:text-xl [&_h2]:font-bold [&_ul]:list-disc [&_ol]:list-decimal [&_ul]:pl-6 [&_ol]:pl-6 [&_p]:min-h-[1.4em]"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
