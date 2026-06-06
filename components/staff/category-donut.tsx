import { CALLS_BY_CATEGORY } from "@/lib/mock-data"

// Hand-built SVG donut chart. Values are percentages that sum to 100.

const SIZE = 180
const STROKE = 26
const R = (SIZE - STROKE) / 2
const C = 2 * Math.PI * R

export function CategoryDonut() {
  const data = CALLS_BY_CATEGORY
  let offset = 0

  return (
    <div className="flex items-center gap-8">
      <div className="relative shrink-0" style={{ width: SIZE, height: SIZE }}>
        <svg viewBox={`0 0 ${SIZE} ${SIZE}`} className="h-full w-full -rotate-90" role="img" aria-label="Calls by category">
          {data.map((d) => {
            const len = (d.value / 100) * C
            const seg = (
              <circle
                key={d.label}
                cx={SIZE / 2}
                cy={SIZE / 2}
                r={R}
                fill="none"
                stroke={d.color}
                strokeWidth={STROKE}
                strokeDasharray={`${len} ${C - len}`}
                strokeDashoffset={-offset}
              />
            )
            offset += len
            return seg
          })}
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-2xl font-bold text-foreground">2.1k</span>
          <span className="text-xs text-muted-foreground">calls</span>
        </div>
      </div>

      <ul className="flex flex-1 flex-col gap-3">
        {data.map((d) => (
          <li key={d.label} className="flex items-center gap-3 text-sm">
            <span className="h-2.5 w-2.5 rounded-full" style={{ background: d.color }} aria-hidden="true" />
            <span className="flex-1 text-foreground">{d.label}</span>
            <span className="font-semibold text-foreground">{d.value}%</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
