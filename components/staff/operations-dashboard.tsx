import { Phone, Clock, CircleCheck, Star, ArrowUp, Calendar } from "lucide-react"
import { MANAGER_KPIS, NEEDS_ATTENTION } from "@/lib/mock-data"
import { StatusBadge } from "@/components/workspace/status-badge"
import { CallsVsResolvedChart } from "@/components/staff/calls-vs-resolved-chart"
import { CategoryDonut } from "@/components/staff/category-donut"
import { HandleTimeChart } from "@/components/staff/handle-time-chart"

const KPI_ICONS = {
  phone: Phone,
  clock: Clock,
  check: CircleCheck,
  star: Star,
} as const

export function OperationsDashboard() {
  return (
    <div className="mx-auto max-w-6xl">
      {/* Header */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-primary">Acme Retail · Support</p>
          <h2 className="mt-1 text-2xl font-bold text-foreground">Operations Dashboard</h2>
        </div>
        <button
          type="button"
          className="flex items-center gap-2 rounded-lg border border-border bg-card px-3.5 py-2 text-sm font-semibold text-foreground shadow-sm transition-colors hover:bg-muted"
        >
          <Calendar className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
          Last 7 days
        </button>
      </div>

      {/* KPI cards */}
      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {MANAGER_KPIS.map((kpi) => {
          const Icon = KPI_ICONS[kpi.icon]
          return (
            <div key={kpi.label} className="rounded-2xl border border-border bg-card p-5 shadow-sm">
              <div className="flex items-start justify-between">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-secondary text-secondary-foreground">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="flex items-center gap-1 rounded-full bg-secondary px-2 py-1 text-xs font-semibold text-secondary-foreground">
                  <ArrowUp className="h-3 w-3" aria-hidden="true" />
                  {kpi.delta}
                </span>
              </div>
              <p className="mt-4 text-3xl font-bold text-foreground">{kpi.value}</p>
              <p className="mt-1 text-sm text-muted-foreground">{kpi.label}</p>
            </div>
          )
        })}
      </div>

      {/* Charts row */}
      <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-3">
        <section className="rounded-2xl border border-border bg-card p-6 shadow-sm lg:col-span-2">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-foreground">Calls vs Resolved</h3>
            <span className="flex items-center gap-1.5 rounded-full bg-secondary px-2.5 py-1 text-xs font-semibold text-secondary-foreground">
              <span className="h-1.5 w-1.5 rounded-full bg-current" aria-hidden="true" />
              AI deflection 71%
            </span>
          </div>
          <div className="mt-4">
            <CallsVsResolvedChart />
          </div>
        </section>

        <section className="rounded-2xl border border-border bg-card p-6 shadow-sm">
          <h3 className="text-base font-bold text-foreground">By category</h3>
          <div className="mt-6">
            <CategoryDonut />
          </div>
        </section>
      </div>

      {/* Bottom row */}
      <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-2">
        <section className="rounded-2xl border border-border bg-card p-6 shadow-sm">
          <h3 className="text-base font-bold text-foreground">Avg. handle time (min)</h3>
          <div className="mt-4">
            <HandleTimeChart />
          </div>
        </section>

        <section className="rounded-2xl border border-border bg-card p-6 shadow-sm">
          <h3 className="text-base font-bold text-foreground">Needs attention</h3>
          <ul className="mt-2 flex flex-col">
            {NEEDS_ATTENTION.map((t) => (
              <li
                key={t.id}
                className="flex items-center gap-4 border-b border-border py-4 last:border-0"
              >
                <span className="h-2 w-2 shrink-0 rounded-full" style={{ background: t.dot }} aria-hidden="true" />
                <span className="font-mono text-sm font-semibold text-primary">{t.id}</span>
                <span className="flex-1 text-sm font-medium text-foreground">{t.title}</span>
                <StatusBadge status={t.status} />
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  )
}
