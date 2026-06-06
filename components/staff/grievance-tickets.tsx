"use client"

import { useMemo, useState } from "react"
import { Download, Search } from "lucide-react"
import { MANAGER_TICKETS, PRIORITY_COLORS } from "@/lib/mock-data"
import { StatusBadge } from "@/components/workspace/status-badge"

// Filter pills shown above the table. "All" shows everything.
const FILTERS = ["All", "Open", "In Progress", "Escalated", "Resolved"] as const
type Filter = (typeof FILTERS)[number]

export function GrievanceTickets() {
  const [filter, setFilter] = useState<Filter>("All")
  const [query, setQuery] = useState("")

  // Client-side filtering of the hardcoded ticket list.
  // NOTE: In production this list would be fetched/paginated from the backend
  // via apiRequest(...) in "@/lib/api-client" with the filter + query as params.
  const tickets = useMemo(() => {
    return MANAGER_TICKETS.filter((t) => {
      const matchesFilter = filter === "All" || t.status === filter
      const q = query.trim().toLowerCase()
      const matchesQuery =
        q === "" ||
        t.id.toLowerCase().includes(q) ||
        t.subject.toLowerCase().includes(q) ||
        t.customer.toLowerCase().includes(q) ||
        t.category.toLowerCase().includes(q)
      return matchesFilter && matchesQuery
    })
  }, [filter, query])

  return (
    <div className="mx-auto max-w-6xl">
      {/* Header */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-primary">Acme Retail</p>
          <h2 className="mt-1 text-2xl font-bold text-foreground">Grievance Tickets</h2>
        </div>
        <button
          type="button"
          className="flex items-center gap-2 rounded-lg border border-border bg-card px-3.5 py-2 text-sm font-semibold text-foreground shadow-sm transition-colors hover:bg-muted"
        >
          <Download className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
          Export
        </button>
      </div>

      {/* Filter pills + search */}
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          {FILTERS.map((f) => {
            const active = f === filter
            return (
              <button
                key={f}
                type="button"
                onClick={() => setFilter(f)}
                className={`rounded-full px-3.5 py-1.5 text-sm font-semibold transition-colors ${
                  active
                    ? "bg-primary text-primary-foreground"
                    : "border border-border bg-card text-muted-foreground hover:bg-muted hover:text-foreground"
                }`}
              >
                {f}
              </button>
            )
          })}
        </div>
        <div className="relative">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search tickets..."
            aria-label="Search tickets"
            className="w-64 rounded-lg border border-border bg-card py-2 pl-9 pr-3 text-sm text-foreground shadow-sm outline-none placeholder:text-muted-foreground focus:ring-2 focus:ring-ring"
          />
        </div>
      </div>

      {/* Table card */}
      <div className="mt-4 overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[860px] border-collapse text-left">
            <thead>
              <tr className="border-b border-border text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                <th className="px-6 py-3 font-semibold">Ticket</th>
                <th className="px-6 py-3 font-semibold">Subject</th>
                <th className="px-6 py-3 font-semibold">Category</th>
                <th className="px-6 py-3 font-semibold">Priority</th>
                <th className="px-6 py-3 font-semibold">Status</th>
                <th className="px-6 py-3 font-semibold">Agent</th>
                <th className="px-6 py-3 text-right font-semibold">Created</th>
              </tr>
            </thead>
            <tbody>
              {tickets.map((t) => (
                <tr key={t.id} className="border-b border-border last:border-0 transition-colors hover:bg-muted/50">
                  <td className="px-6 py-4 align-middle">
                    <span className="font-mono text-sm font-semibold text-primary">{t.id}</span>
                  </td>
                  <td className="px-6 py-4 align-middle">
                    <p className="text-sm font-bold text-foreground">{t.subject}</p>
                    <p className="mt-0.5 text-xs text-muted-foreground">
                      {t.customer} · {t.channel}
                    </p>
                  </td>
                  <td className="px-6 py-4 align-middle text-sm text-foreground">{t.category}</td>
                  <td className="px-6 py-4 align-middle">
                    <span className="flex items-center gap-2 text-sm text-foreground">
                      <span
                        className="h-2 w-2 rounded-full"
                        style={{ background: PRIORITY_COLORS[t.priority] }}
                        aria-hidden="true"
                      />
                      {t.priority}
                    </span>
                  </td>
                  <td className="px-6 py-4 align-middle">
                    <StatusBadge status={t.status} />
                  </td>
                  <td className="px-6 py-4 align-middle text-sm text-foreground">{t.agent}</td>
                  <td className="px-6 py-4 align-middle text-right text-sm text-muted-foreground">{t.created}</td>
                </tr>
              ))}
              {tickets.length === 0 && (
                <tr>
                  <td colSpan={7} className="px-6 py-12 text-center text-sm text-muted-foreground">
                    No tickets match your filters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
