import { readDocument } from "./noteText";

function renderNode(node, key) {
  if (!node || typeof node !== "object") return null;

  if (node.type === "text") {
    let text = node.text;

    (node.marks || []).forEach((mark) => {
      if (mark.type === "bold") {
        text = <strong>{text}</strong>;
      } else if (mark.type === "italic") {
        text = <em>{text}</em>;
      } else if (mark.type === "underline") {
        text = <u>{text}</u>;
      } else if (mark.type === "strike") {
        text = <s>{text}</s>;
      }
    });

    return <span key={key}>{text}</span>;
  }

  if (node.type === "hardBreak") {
    return <br key={key} />;
  }

  const children = (node.content || []).map((child, index) =>
    renderNode(child, index),
  );

  switch (node.type) {
    case "doc":
      return <div key={key}>{children}</div>;

    case "paragraph":
      return (
        <p key={key} className="min-h-[1em]">
          {children}
        </p>
      );

    case "heading":
      return (
        <p key={key} className="font-bold">
          {children}
        </p>
      );

    case "bulletList":
      return (
        <ul key={key} className="list-disc pl-4">
          {children}
        </ul>
      );

    case "orderedList":
      return (
        <ol key={key} className="list-decimal pl-4">
          {children}
        </ol>
      );

    case "listItem":
      return <li key={key}>{children}</li>;

    case "blockquote":
      return (
        <blockquote key={key} className="border-l-2 border-slate-300 pl-2">
          {children}
        </blockquote>
      );

    case "codeBlock":
      return <pre key={key}>{children}</pre>;

    default:
      return null;
  }
}

export default function NotePreview({ value }) {
  const document = readDocument(value);

  return (
    <div className="mt-1 max-h-12 min-h-0 flex-1 overflow-hidden text-[11px] leading-4 text-slate-500">
      {document ? (
        renderNode(document, "document")
      ) : (
        <p className="whitespace-pre-wrap">{value}</p>
      )}
    </div>
  );
}
