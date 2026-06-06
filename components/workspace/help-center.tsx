"use client"

import { useState } from "react"
import { Search, ArrowRight } from "lucide-react"

// In production these articles would be fetched from a CMS / knowledge base via
// a service that calls `apiRequest(...)` from "@/lib/api-client" instead of the
// hardcoded HELP_ARTICLES constant below.

const HELP_ARTICLES = [
  "How do I request a refund?",
  "How long do refunds take?",
  "Can I change my delivery address?",
  "How do I cancel a subscription?",
  "Track my complaint status",
  "Talk to a human agent",
]

export function HelpCenter() {
  const [query, setQuery] = useState("")

  const articles = HELP_ARTICLES.filter((a) => a.toLowerCase().includes(query.toLowerCase()))

  return (
    <div className="flex flex-col gap-6">
      {/* Heading */}
      <div>
        <p className="text-xs font-bold uppercase tracking-wider text-primary">Support</p>
        <h1 className="mt-1 text-2xl font-bold text-foreground">Help Center</h1>
      </div>

      {/* Search */}
      <div className="relative">
        <Search
          className="pointer-events-none absolute left-5 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground"
          aria-hidden="true"
        />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search help articles, e.g. 'refund timeline'..."
          aria-label="Search help articles"
          className="w-full rounded-2xl border border-border bg-card py-4 pl-14 pr-5 text-sm text-foreground shadow-sm outline-none transition-colors placeholder:text-muted-foreground focus:border-primary"
        />
      </div>

      {/* Article grid */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {articles.map((article) => (
          <button
            key={article}
            type="button"
            className="group flex items-center justify-between gap-4 rounded-2xl border border-border bg-card px-6 py-5 text-left shadow-sm transition-colors hover:bg-muted"
          >
            <span className="text-base font-bold text-foreground">{article}</span>
            <ArrowRight
              className="h-5 w-5 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </button>
        ))}

        {articles.length === 0 && (
          <p className="col-span-full py-12 text-center text-sm text-muted-foreground">
            No articles match your search.
          </p>
        )}
      </div>
    </div>
  )
}
