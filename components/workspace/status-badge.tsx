import type { TicketStatus } from "@/lib/types"

const STYLES: Record<TicketStatus, string> = {
  "In Progress": "border-[oklch(0.85_0.09_75)] bg-[oklch(0.97_0.04_75)] text-[oklch(0.5_0.12_60)]",
  Resolved: "border-[oklch(0.85_0.08_162)] bg-[oklch(0.95_0.04_162)] text-[oklch(0.45_0.12_162)]",
  Closed: "border-border bg-muted text-muted-foreground",
  Open: "border-[oklch(0.85_0.07_240)] bg-[oklch(0.96_0.03_240)] text-[oklch(0.45_0.1_240)]",
  Escalated: "border-[oklch(0.85_0.09_25)] bg-[oklch(0.96_0.04_25)] text-[oklch(0.55_0.18_25)]",
}

export function StatusBadge({ status }: { status: TicketStatus }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-semibold ${STYLES[status]}`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current" aria-hidden="true" />
      {status}
    </span>
  )
}
