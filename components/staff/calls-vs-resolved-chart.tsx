"use client"

import { CALLS_VS_RESOLVED } from "@/lib/mock-data"

// Hand-built SVG area/line chart. In production this could be swapped for a
// charting lib fed by data from `apiRequest(...)` in "@/lib/api-client".

const W = 760
const H = 220
const PAD_X = 16
const PAD_Y = 24

export function CallsVsResolvedChart() {
  const data = CALLS_VS_RESOLVED
  const max = Math.max(...data.flatMap((d) => [d.calls, d.resolved])) * 1.1
  const min = Math.min(...data.flatMap((d) => [d.calls, d.resolved])) * 0.85
  const stepX = (W - PAD_X * 2) / (data.length - 1)

  const x = (i: number) => PAD_X + i * stepX
  const y = (v: number) => PAD_Y + (H - PAD_Y * 2) * (1 - (v - min) / (max - min))

  const line = (key: "calls" | "resolved") =>
    data.map((d, i) => `${i === 0 ? "M" : "L"} ${x(i)} ${y(d[key])}`).join(" ")

  const area = `${line("calls")} L ${x(data.length - 1)} ${H - PAD_Y} L ${x(0)} ${H - PAD_Y} Z`

  const calls = "oklch(0.56 0.13 162)"
  const resolved = "oklch(0.6 0.16 265)"

  return (
    <div className="w-full">
      <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full" role="img" aria-label="Calls versus resolved over the week">
        <defs>
          <linearGradient id="callsFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={calls} stopOpacity="0.18" />
            <stop offset="100%" stopColor={resolved} stopOpacity="0.02" />
          </linearGradient>
        </defs>
        <path d={area} fill="url(#callsFill)" />
        <path d={line("resolved")} fill="none" stroke={resolved} strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
        <path d={line("calls")} fill="none" stroke={calls} strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
        {data.map((d, i) => (
          <g key={d.day}>
            <circle cx={x(i)} cy={y(d.calls)} r="3" fill={calls} />
            <circle cx={x(i)} cy={y(d.resolved)} r="3" fill={resolved} />
          </g>
        ))}
      </svg>

      <div className="mt-3 flex items-center justify-between px-2 text-xs text-muted-foreground">
        {data.map((d) => (
          <span key={d.day}>{d.day}</span>
        ))}
      </div>

      <div className="mt-3 flex items-center gap-5 px-2 text-xs font-medium text-muted-foreground">
        <span className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full" style={{ background: calls }} aria-hidden="true" />
          Calls
        </span>
        <span className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full" style={{ background: resolved }} aria-hidden="true" />
          Resolved
        </span>
      </div>
    </div>
  )
}
