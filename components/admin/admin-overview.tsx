import { Phone, Clock, Building2, Bot, Zap, Activity, ArrowUp, Globe } from "lucide-react"
import { ADMIN_KPIS, SYSTEM_HEALTH } from "@/lib/mock-data"
import { PlatformCallVolumeChart } from "@/components/admin/platform-call-volume-chart"

const KPI_ICONS = {
  phone: Phone,
  clock: Clock,
  building: Building2,
  bot: Bot,
  zap: Zap,
  activity: Activity,
} as const

// Tint per card icon to match the reference (subtle green/blue/violet/amber chips).
const ICON_TINT: Record<string, string> = {
  phone: "bg-secondary text-secondary-foreground",
  clock: "bg-[oklch(0.95_0.03_265)] text-[oklch(0.5_0.16_265)]",
  building: "bg-[oklch(0.95_0.03_300)] text-[oklch(0.5_0.14_300)]",
  bot: "bg-[oklch(0.96_0.05_75)] text-[oklch(0.6_0.13_70)]",
  zap: "bg-secondary text-secondary-foreground",
  activity: "bg-[oklch(0.95_0.03_265)] text-[oklch(0.5_0.16_265)]",
}

function UptimeRing({ uptime }: { uptime: number }) {
  const r = 52
  const c = 2 * Math.PI * r
  const pct = Math.min(uptime, 100) / 100
  return (
    <div className="relative flex h-36 w-36 items-center justify-center">
      <svg viewBox="0 0 120 120" className="h-full w-full -rotate-90">
        <circle cx="60" cy="60" r={r} fill="none" stroke="currentColor" strokeWidth="10" className="text-muted" />
        <circle
          cx="60"
          cy="60"
          r={r}
          fill="none"
          stroke="oklch(0.56 0.13 162)"
          strokeWidth="10"
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={c * (1 - pct)}
        />
      </svg>
      <span className="absolute flex flex-col items-center leading-none">
        <span className="text-2xl font-bold text-foreground">{uptime}%</span>
        <span className="mt-1 text-xs text-muted-foreground">uptime</span>
      </span>
    </div>
  )
}

export function AdminOverview() {
  return (
    <div className="mx-auto max-w-7xl">
      {/* Header */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-primary">GRS Platform</p>
          <h2 className="mt-1 text-2xl font-bold text-foreground">Admin Overview</h2>
        </div>
        <button
          type="button"
          className="flex items-center gap-2 rounded-lg border border-border bg-card px-3.5 py-2 text-sm font-semibold text-foreground shadow-sm transition-colors hover:bg-muted"
        >
          <Globe className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
          All organizations
        </button>
      </div>

      {/* KPI cards */}
      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {ADMIN_KPIS.map((kpi) => {
          const Icon = KPI_ICONS[kpi.icon]
          return (
            <div key={kpi.label} className="rounded-2xl border border-border bg-card p-5 shadow-sm">
              <div className="flex items-start justify-between">
                <span className={`flex h-10 w-10 items-center justify-center rounded-xl ${ICON_TINT[kpi.icon]}`}>
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                {kpi.delta ? (
                  <span className="flex items-center gap-1 rounded-full bg-secondary px-2 py-1 text-xs font-semibold text-secondary-foreground">
                    <ArrowUp className="h-3 w-3" aria-hidden="true" />
                    {kpi.delta}
                  </span>
                ) : null}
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
          <h3 className="text-base font-bold text-foreground">Platform call volume</h3>
          <div className="mt-4">
            <PlatformCallVolumeChart />
          </div>
        </section>

        <section className="rounded-2xl border border-border bg-card p-6 shadow-sm">
          <h3 className="text-base font-bold text-foreground">System health</h3>
          <div className="mt-6 flex justify-center">
            <UptimeRing uptime={SYSTEM_HEALTH.uptime} />
          </div>
          <ul className="mt-8 flex flex-col gap-4">
            {SYSTEM_HEALTH.metrics.map((m) => (
              <li key={m.label} className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">{m.label}</span>
                <span
                  className={`font-mono font-semibold ${
                    m.status === "warn" ? "text-[oklch(0.65_0.16_60)]" : "text-primary"
                  }`}
                >
                  {m.value}
                </span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  )
}
