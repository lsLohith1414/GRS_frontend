import { HANDLE_TIME_BY_WEEK } from "@/lib/mock-data"

// Hand-built CSS bar chart for avg. handle time per week.

export function HandleTimeChart() {
  const data = HANDLE_TIME_BY_WEEK
  const max = Math.max(...data.map((d) => d.minutes))
  const amber = "oklch(0.75 0.15 70)"

  return (
    <div className="flex h-56 flex-col">
      <div className="flex flex-1 items-end justify-between gap-4 px-2">
        {data.map((d) => (
          <div key={d.week} className="flex flex-1 flex-col items-center justify-end gap-2 self-stretch">
            <div
              className="w-full max-w-12 rounded-t-md"
              style={{ height: `${(d.minutes / max) * 100}%`, background: amber }}
              role="img"
              aria-label={`${d.week}: ${d.minutes} minutes`}
            />
          </div>
        ))}
      </div>
      <div className="mt-3 flex items-center justify-between gap-4 px-2 text-xs text-muted-foreground">
        {data.map((d) => (
          <span key={d.week} className="flex-1 text-center">
            {d.week}
          </span>
        ))}
      </div>
    </div>
  )
}
