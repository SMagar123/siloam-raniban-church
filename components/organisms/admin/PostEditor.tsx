"use client"

import { useState } from "react"
import { BlockNoteView } from "@blocknote/mantine"
import { useCreateBlockNote } from "@blocknote/react"
import type { PartialBlock } from "@blocknote/core"

export function PostEditor() {
  const editor = useCreateBlockNote()
  const [content, setContent] = useState(() => JSON.stringify(editor.document))

  return (
    <div className="flex flex-col gap-2">
      <label className="text-sm font-medium text-foreground">
        Article content *
      </label>
      <p className="text-xs text-muted-foreground">
        Type “/” to add headings, lists, quotes, images, and other blocks.
      </p>
      <div className="min-h-80 rounded-xl border border-border bg-background p-3">
        <BlockNoteView
          editor={editor}
          onChange={() => setContent(JSON.stringify(editor.document))}
        />
      </div>
      <input type="hidden" name="content" value={content} required />
    </div>
  )
}

export function PostContent({ content }: { content: string }) {
  let blocks: PartialBlock[] | null = null
  try {
    const parsed: unknown = JSON.parse(content)
    if (Array.isArray(parsed)) blocks = parsed as PartialBlock[]
  } catch {
    // Older posts may contain HTML or Markdown rather than BlockNote JSON.
  }

  if (!blocks) {
    return (
      <div className="prose prose-lg prose-slate max-w-none whitespace-pre-wrap text-muted-foreground">
        {content.replace(/<[^>]*>/g, " ").trim()}
      </div>
    )
  }

  return <BlockNoteReader blocks={blocks} />
}

function BlockNoteReader({ blocks }: { blocks: PartialBlock[] }) {
  const editor = useCreateBlockNote({ initialContent: blocks })
  return (
    <div className="prose prose-lg prose-slate max-w-none [&_.bn-editor]:bg-transparent">
      <BlockNoteView editor={editor} editable={false} />
    </div>
  )
}
