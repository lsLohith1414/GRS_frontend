"use client"

import { useState } from "react"
import { ListFilter } from "lucide-react"
import { RECENT_GRIEVANCES } from "@/lib/mock-data"
import { StatusBadge } from "@/components/workspace/status-badge"
import type { TicketStatus } from "@/lib/types"

// In production these tickets would be fetched per-customer via a service
// that calls `apiRequest(...)` from "@/lib/api-client" instead of importing
// the hardcoded RECENT_GRIEVANCES constant.

const FILTERS: ("All status" | TicketStatus)[] = ["All status", "In Progress", "Resolved", "Closed", "Open"]

export function MyTickets() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All status")
  const [menuOpen, setMenuOpen] = useState(false)

  const tickets =
    filter === "All status" ? RECENT_GRIEVANCES : RECENT_GRIEVANCES.filter((t) => t.status === filter)

  return (
    <div className="flex flex-col gap-5">
      {/* Heading row */}
      <div className="flex items-end justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-primary">Customer</p>
          <h1 className="mt-1 text-2xl font-bold text-foreground">My Tickets</h1>
        </div>

        {/* Status filter */}
        <div className="relative">
          <button
            type="button"
            onClick={() => setMenuOpen((o) => !o)}
            aria-haspopup="menu"
            aria-expanded={menuOpen}
            className="inline-flex items-center gap-2 rounded-xl border border-border bg-card px-3.5 py-2 text-sm font-semibold text-foreground shadow-sm transition-colors hover:bg-muted"
          >
            <ListFilter className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
            {filter}
          </button>

          {menuOpen && (
            <div
              role="menu"
              className="absolute right-0 z-10 mt-2 w-44 overflow-hidden rounded-xl border border-border bg-card py-1 shadow-lg"
            >
              {FILTERS.map((f) => (
                <button
                  key={f}
                  type="button"
                  role="menuitemradio"
                  aria-checked={filter === f}
                  onClick={() => {
                    setFilter(f)
                    setMenuOpen(false)
                  }}
                  className={`flex w-full items-center px-3.5 py-2 text-left text-sm transition-colors hover:bg-muted ${
                    filter === f ? "font-semibold text-foreground" : "text-muted-foreground"
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Tickets table */}
      <section className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-border">
              {["Ticket", "Subject", "Category", "Status", "Updated"].map((col) => (
                <th
                  key={col}
                  scope="col"
                  className="px-6 py-4 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground"
                >
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {tickets.map((ticket) => (
              <tr
                key={ticket.id}
                className="border-b border-border last:border-0 transition-colors hover:bg-muted/50"
              >
                <td className="px-6 py-4 font-mono text-sm font-medium text-primary">{ticket.id}</td>
                <td className="px-6 py-4 text-sm font-bold text-foreground">{ticket.title}</td>
                <td className="px-6 py-4 text-sm text-muted-foreground">{ticket.category}</td>
                <td className="px-6 py-4">
                  <StatusBadge status={ticket.status} />
                </td>
                <td className="px-6 py-4 text-sm text-muted-foreground">{ticket.age}</td>
              </tr>
            ))}

            {tickets.length === 0 && (
              <tr>
                <td colSpan={5} className="px-6 py-12 text-center text-sm text-muted-foreground">
                  No tickets match this filter.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </section>
    </div>
  )
}
