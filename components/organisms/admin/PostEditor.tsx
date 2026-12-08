"use client"

import { useEffect, useRef, useState } from "react"
import { BlockNoteView } from "@blocknote/mantine"
import { useCreateBlockNote } from "@blocknote/react"
import type { PartialBlock } from "@blocknote/core"

function parseBlocks(content?: string): PartialBlock[] | undefined {
  if (!content) return undefined
  try {
    const parsed: unknown = JSON.parse(content)
    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed as PartialBlock[]
    }
  } catch {
    // Older posts may contain HTML or plain text rather than BlockNote JSON.
  }
  return undefined
}

export function PostEditor({ initialContent }: { initialContent?: string }) {
  const initialBlocks = parseBlocks(initialContent)
  const editor = useCreateBlockNote(
    initialBlocks ? { initialContent: initialBlocks } : undefined
  )
  const [content, setContent] = useState(
    () => initialContent || JSON.stringify(editor.document)
  )
  const didHydrateLegacyRef = useRef(false)

  useEffect(() => {
    if (didHydrateLegacyRef.current) return
    if (!initialContent || initialBlocks) return

    didHydrateLegacyRef.current = true
    let cancelled = false

    async function loadLegacyContent() {
      try {
        const parsed = await editor.tryParseHTMLToBlocks(initialContent!)
        if (cancelled) return
        if (parsed && parsed.length > 0) {
          editor.replaceBlocks(editor.document, parsed)
        } else {
          editor.replaceBlocks(editor.document, [
            {
              type: "paragraph",
              content: initialContent!.replace(/<[^>]*>/g, " ").trim(),
            },
          ])
        }
        setContent(JSON.stringify(editor.document))
      } catch {
        // Fallback: keep existing initialContent string
      }
    }

    loadLegacyContent()
    return () => {
      cancelled = true
    }
  }, [editor, initialBlocks, initialContent])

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
          theme="light"
          onChange={() => setContent(JSON.stringify(editor.document))}
        />
      </div>
      <input type="hidden" name="content" value={content} required />
    </div>
  )
}

export function PostContent({ content }: { content: string }) {
  const blocks = parseBlocks(content)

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
      <BlockNoteView editor={editor} theme="light" editable={false} />
    </div>
  )
}
