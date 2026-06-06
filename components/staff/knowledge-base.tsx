"use client"

import { useState } from "react"
import { Upload, Database, FileText, SlidersHorizontal, Search, Plus, ChevronRight } from "lucide-react"
import { KB_DOCUMENTS, KB_SETTINGS, KB_TEST_MATCH } from "@/lib/mock-data"

// Small status badge local to the KB (doc indexing states are not ticket statuses).
function DocStatus({ status }: { status: "Indexed" | "Processing" }) {
  const styles =
    status === "Indexed"
      ? "border-[oklch(0.85_0.08_162)] bg-[oklch(0.95_0.04_162)] text-[oklch(0.45_0.12_162)]"
      : "border-[oklch(0.85_0.09_75)] bg-[oklch(0.97_0.04_75)] text-[oklch(0.5_0.12_60)]"
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-semibold ${styles}`}>
      <span className="h-1.5 w-1.5 rounded-full bg-current" aria-hidden="true" />
      {status}
    </span>
  )
}

export function KnowledgeBase() {
  // Local UI state for the retrieval sliders + test query.
  // NOTE: In production these would persist via apiRequest(...) ("@/lib/api-client")
  // and the test query would hit a real RAG retrieval endpoint.
  const [chunkSize, setChunkSize] = useState(KB_SETTINGS.chunkSize)
  const [topK, setTopK] = useState(KB_SETTINGS.topK)
  const [query, setQuery] = useState("")

  return (
    <div className="mx-auto max-w-6xl">
      {/* Header */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-primary">RAG</p>
          <h2 className="mt-1 text-2xl font-bold text-foreground">Knowledge Base</h2>
        </div>
        <button
          type="button"
          className="flex items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground shadow-sm transition-colors hover:opacity-90"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          Upload documents
        </button>
      </div>

      <div className="mt-6 grid gap-5 lg:grid-cols-[1fr_22rem]">
        {/* Left column: upload + indexed docs */}
        <div className="flex flex-col gap-5">
          {/* Drag & drop zone */}
          <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border bg-card px-6 py-10 text-center shadow-sm">
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-secondary text-secondary-foreground">
              <Upload className="h-5 w-5" aria-hidden="true" />
            </span>
            <p className="mt-4 text-base font-bold text-foreground">Drag &amp; drop documents here</p>
            <p className="mt-1 text-sm text-muted-foreground">PDF, DOCX, CSV, TXT, or paste a URL · up to 50 MB</p>
          </div>

          {/* Indexed documents */}
          <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
            <div className="flex items-center justify-between border-b border-border px-5 py-4">
              <span className="flex items-center gap-2 text-sm font-bold text-foreground">
                <Database className="h-4 w-4 text-primary" aria-hidden="true" />
                Indexed documents
              </span>
              <span className="text-xs text-muted-foreground">6 docs · 1.6k chunks</span>
            </div>
            <ul>
              {KB_DOCUMENTS.map((doc) => (
                <li
                  key={doc.name}
                  className="flex items-center justify-between gap-4 border-b border-border px-5 py-4 last:border-0"
                >
                  <div className="flex items-center gap-3">
                    <FileText className="h-5 w-5 shrink-0 text-muted-foreground" aria-hidden="true" />
                    <div>
                      <p className="text-sm font-bold text-foreground">{doc.name}</p>
                      <p className="mt-0.5 text-xs text-muted-foreground">
                        {doc.size} · {doc.chunks} · {doc.age}
                      </p>
                    </div>
                  </div>
                  <DocStatus status={doc.status} />
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Right column: retrieval settings + test retrieval */}
        <div className="flex flex-col gap-5">
          {/* Retrieval settings */}
          <div className="rounded-2xl border border-border bg-card p-5 shadow-sm">
            <p className="flex items-center gap-2 text-sm font-bold text-foreground">
              <SlidersHorizontal className="h-4 w-4 text-primary" aria-hidden="true" />
              Retrieval settings
            </p>

            {/* Chunk size */}
            <div className="mt-5">
              <div className="flex items-center justify-between text-sm">
                <span className="font-semibold text-foreground">Chunk size</span>
                <span className="text-muted-foreground">{chunkSize} tokens</span>
              </div>
              <input
                type="range"
                min={KB_SETTINGS.chunkSizeMin}
                max={KB_SETTINGS.chunkSizeMax}
                step={64}
                value={chunkSize}
                onChange={(e) => setChunkSize(Number(e.target.value))}
                aria-label="Chunk size in tokens"
                className="kb-slider mt-2 w-full"
                style={
                  {
                    "--kb-fill": `${
                      ((chunkSize - KB_SETTINGS.chunkSizeMin) / (KB_SETTINGS.chunkSizeMax - KB_SETTINGS.chunkSizeMin)) *
                      100
                    }%`,
                  } as React.CSSProperties
                }
              />
            </div>

            {/* Top-K */}
            <div className="mt-5">
              <div className="flex items-center justify-between text-sm">
                <span className="font-semibold text-foreground">Top-K results</span>
                <span className="text-muted-foreground">{topK}</span>
              </div>
              <input
                type="range"
                min={KB_SETTINGS.topKMin}
                max={KB_SETTINGS.topKMax}
                step={1}
                value={topK}
                onChange={(e) => setTopK(Number(e.target.value))}
                aria-label="Top-K results"
                className="kb-slider mt-2 w-full"
                style={
                  {
                    "--kb-fill": `${
                      ((topK - KB_SETTINGS.topKMin) / (KB_SETTINGS.topKMax - KB_SETTINGS.topKMin)) * 100
                    }%`,
                  } as React.CSSProperties
                }
              />
            </div>

            {/* Embedding model selector */}
            <button
              type="button"
              className="mt-5 flex w-full items-center justify-between rounded-xl border border-border bg-background px-3.5 py-3 text-sm text-foreground transition-colors hover:bg-muted"
            >
              <span className="flex items-center gap-2">
                <SlidersHorizontal className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
                {KB_SETTINGS.embeddingModel}
              </span>
              <ChevronRight className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
            </button>
          </div>

          {/* Test retrieval */}
          <div className="rounded-2xl border border-border bg-card p-5 shadow-sm">
            <p className="flex items-center gap-2 text-sm font-bold text-foreground">
              <Search className="h-4 w-4 text-primary" aria-hidden="true" />
              Test retrieval
            </p>
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Ask: how long do refunds take?"
              aria-label="Test retrieval query"
              className="mt-3 w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm text-foreground outline-none placeholder:text-muted-foreground focus:ring-2 focus:ring-ring"
            />
            <div className="mt-3 rounded-xl border border-border bg-muted/50 p-3.5">
              <p className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
                ↳ Top match · {KB_TEST_MATCH.score} · {KB_TEST_MATCH.source}
              </p>
              <p className="mt-1.5 text-sm text-foreground">{KB_TEST_MATCH.answer}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
