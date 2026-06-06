import Link from "next/link"
import { Mic, Ticket, Clock, CheckCircle2, Star, ChevronRight, ArrowRight } from "lucide-react"
import { CURRENT_CUSTOMER, CUSTOMER_STATS, RECENT_GRIEVANCES } from "@/lib/mock-data"
import { StatusBadge } from "@/components/workspace/status-badge"

const STAT_ICONS = {
  clock: Clock,
  check: CheckCircle2,
  star: Star,
}

const STAT_ICON_STYLES = {
  clock: "bg-secondary text-secondary-foreground",
  check: "bg-[oklch(0.95_0.03_265)] text-[oklch(0.5_0.13_265)]",
  star: "bg-[oklch(0.96_0.05_85)] text-[oklch(0.55_0.12_75)]",
}

export function CustomerHome() {
  return (
    <div className="flex flex-col gap-6">
      {/* Welcome card */}
      <section className="relative overflow-hidden rounded-2xl border border-border bg-gradient-to-r from-[oklch(0.97_0.03_162)] to-card p-8">
        <div
          className="pointer-events-none absolute -right-10 top-0 h-40 w-40 rounded-full bg-[oklch(0.75_0.12_162)] opacity-30 blur-3xl"
          aria-hidden="true"
        />
        <p className="text-xs font-semibold uppercase tracking-wider text-primary">Welcome back</p>
        <h2 className="mt-2 text-3xl font-bold text-foreground">Hello, {CURRENT_CUSTOMER.firstName}</h2>
        <p className="mt-2 max-w-xl text-muted-foreground leading-relaxed">
          Have a problem with an order or payment? Talk to Aria — most grievances are resolved in under 3 minutes, any
          time of day.
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          <Link
            href="/workspace/agent"
            className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-sm transition-colors hover:opacity-90"
          >
            <Mic className="h-4 w-4" aria-hidden="true" />
            Talk to Agent
          </Link>
          <Link
            href="/workspace/tickets"
            className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-5 py-3 text-sm font-semibold text-foreground shadow-sm transition-colors hover:bg-muted"
          >
            <Ticket className="h-4 w-4" aria-hidden="true" />
            My Tickets
          </Link>
        </div>
      </section>

      {/* Stats */}
      <section className="grid gap-4 sm:grid-cols-3">
        {CUSTOMER_STATS.map((stat) => {
          const Icon = STAT_ICONS[stat.icon]
          return (
            <div key={stat.label} className="rounded-2xl border border-border bg-card p-6 shadow-sm">
              <span
                className={`flex h-10 w-10 items-center justify-center rounded-xl ${STAT_ICON_STYLES[stat.icon]}`}
              >
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <p className="mt-4 text-2xl font-bold text-foreground">{stat.value}</p>
              <p className="mt-1 text-sm text-muted-foreground">{stat.label}</p>
            </div>
          )
        })}
      </section>

      {/* Recent grievances */}
      <section className="rounded-2xl border border-border bg-card p-6 shadow-sm">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-bold text-foreground">Recent grievances</h3>
          <Link
            href="/workspace/tickets"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary transition-opacity hover:opacity-80"
          >
            View all
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
        <ul className="mt-4 divide-y divide-border">
          {RECENT_GRIEVANCES.map((t) => (
            <li key={t.id}>
              <Link
                href={`/workspace/tickets/${t.id}`}
                className="flex items-center gap-4 py-4 transition-colors hover:bg-muted/50"
              >
                <span className="w-20 shrink-0 text-sm font-semibold text-primary">{t.id}</span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-semibold text-foreground">{t.title}</span>
                  <span className="block text-xs text-muted-foreground">
                    {t.category} · {t.age}
                  </span>
                </span>
                <StatusBadge status={t.status} />
                <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground" aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
