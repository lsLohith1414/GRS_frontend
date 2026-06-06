"use client"

import { useEffect, useState } from "react"
import { ArrowRight, Mic, Volume2, MessageSquare, ClipboardList } from "lucide-react"
import { CALL_TRANSCRIPT, AUTO_LOGGED_TICKET } from "@/lib/mock-data"
import { StatusBadge } from "@/components/workspace/status-badge"

const WAVE_BARS = [14, 22, 30, 24, 16, 28, 20, 12, 26, 18, 22]

/** Formats elapsed seconds as MM:SS. */
function formatDuration(totalSeconds: number) {
  const minutes = Math.floor(totalSeconds / 60)
  const seconds = totalSeconds % 60
  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`
}

export function TalkToAgent() {
  // Local-only call timer. In production this would be driven by the live
  // session from `services/agent-service.ts` (startAgentSession).
  const [elapsed, setElapsed] = useState(38)

  useEffect(() => {
    const id = setInterval(() => setElapsed((s) => s + 1), 1000)
    return () => clearInterval(id)
  }, [])

  return (
    <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
      {/* Live call panel */}
      <section className="flex flex-col rounded-2xl border border-border bg-card p-6 shadow-sm">
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-2 rounded-full bg-secondary px-3 py-1 text-xs font-semibold text-secondary-foreground">
            <span className="h-1.5 w-1.5 rounded-full bg-primary" aria-hidden="true" />
            Connected
          </span>
          <span className="font-mono text-sm tabular-nums text-muted-foreground">{formatDuration(elapsed)}</span>
        </div>

        <div className="flex flex-1 flex-col items-center justify-center py-10">
          {/* Animated voice orb */}
          <div
            className="h-48 w-48 rounded-full bg-[radial-gradient(circle_at_35%_30%,oklch(0.62_0.16_265),oklch(0.56_0.13_162))] shadow-lg"
            style={{ animation: "grs-pulse 2.4s ease-in-out infinite" }}
            aria-hidden="true"
          />

          {/* Waveform */}
          <div className="mt-8 flex h-9 items-end gap-1" aria-hidden="true">
            {WAVE_BARS.map((height, i) => (
              <span
                key={i}
                className="w-1.5 rounded-full bg-primary"
                style={{
                  height: `${height}px`,
                  animation: `grs-wave 1s ease-in-out ${i * 0.08}s infinite alternate`,
                }}
              />
            ))}
          </div>

          <p className="mt-4 text-sm font-medium text-foreground">Aria is speaking…</p>

          {/* Call controls */}
          <div className="mt-8 flex items-center gap-4">
            <button
              type="button"
              aria-label="Hand off to a human agent"
              className="flex h-12 w-12 items-center justify-center rounded-xl border border-border bg-card text-muted-foreground shadow-sm transition-colors hover:bg-muted hover:text-foreground"
            >
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              aria-label="Toggle microphone"
              className="flex h-16 w-16 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg shadow-primary/30 transition-opacity hover:opacity-90"
            >
              <Mic className="h-6 w-6" aria-hidden="true" />
            </button>
            <button
              type="button"
              aria-label="Toggle speaker"
              className="flex h-12 w-12 items-center justify-center rounded-xl border border-border bg-card text-muted-foreground shadow-sm transition-colors hover:bg-muted hover:text-foreground"
            >
              <Volume2 className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <p className="mt-6 max-w-xs text-balance text-center text-xs leading-relaxed text-muted-foreground">
            Simulated call. Live speech is powered by ElevenLabs / Sesame TTS + STT in production.
          </p>
        </div>
      </section>

      {/* Right column: transcript + auto-logged ticket */}
      <div className="flex flex-col gap-6">
        {/* Live transcript */}
        <section className="rounded-2xl border border-border bg-card p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <h2 className="inline-flex items-center gap-2 text-base font-bold text-foreground">
              <MessageSquare className="h-4 w-4 text-primary" aria-hidden="true" />
              Live Transcript
            </h2>
            <span className="text-xs font-medium text-muted-foreground">EN · auto</span>
          </div>

          <ul className="mt-5 flex flex-col gap-3">
            {CALL_TRANSCRIPT.map((turn, i) => {
              const isCustomer = turn.speaker === "customer"
              return (
                <li key={i} className={`flex ${isCustomer ? "justify-end" : "justify-start"}`}>
                  <div
                    className={`max-w-[80%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                      isCustomer
                        ? "bg-primary text-primary-foreground"
                        : "border border-border bg-muted text-foreground"
                    }`}
                  >
                    <span
                      className={`block text-[10px] font-semibold uppercase tracking-wider ${
                        isCustomer ? "text-primary-foreground/70" : "text-muted-foreground"
                      }`}
                    >
                      {turn.speaker === "aria" ? "Aria" : "Customer"}
                    </span>
                    <span className="mt-0.5 block">{turn.text}</span>
                  </div>
                </li>
              )
            })}
          </ul>
        </section>

        {/* Auto-logged ticket */}
        <section className="rounded-2xl border border-border bg-card p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <h2 className="inline-flex items-center gap-2 text-base font-bold text-foreground">
              <ClipboardList className="h-4 w-4 text-primary" aria-hidden="true" />
              Auto-logged Ticket
            </h2>
            <StatusBadge status={AUTO_LOGGED_TICKET.status} />
          </div>

          <dl className="mt-5 grid grid-cols-2 gap-x-6 gap-y-4">
            {AUTO_LOGGED_TICKET.fields.map((field) => (
              <div key={field.label}>
                <dt className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                  {field.label}
                </dt>
                <dd className="mt-1 font-mono text-sm text-foreground">{field.value}</dd>
              </div>
            ))}
          </dl>
        </section>
      </div>

      <style jsx>{`
        @keyframes grs-wave {
          from {
            transform: scaleY(0.4);
          }
          to {
            transform: scaleY(1);
          }
        }
        @keyframes grs-pulse {
          0%,
          100% {
            transform: scale(1);
            opacity: 0.95;
          }
          50% {
            transform: scale(1.04);
            opacity: 1;
          }
        }
      `}</style>
    </div>
  )
}
