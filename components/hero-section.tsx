"use client"

import { useState } from "react"
import { Mic } from "lucide-react"
import { STATS } from "@/lib/content"
import { LiveCallCard } from "@/components/live-call-card"

export function HeroSection() {
  const [started, setStarted] = useState(false)

  // NOTE: Hardcoded UI only. To trigger a real trial/session later, call
  // startTrial() from "@/services/demo-service" here once a backend exists.
  function handleTryAgent() {
    setStarted(true)
  }

  return (
    <section id="product" className="mx-auto max-w-7xl px-6 py-16 lg:py-24">
      <div className="grid items-center gap-12 lg:grid-cols-2">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full bg-secondary px-3 py-1 text-xs font-semibold text-secondary-foreground">
            <span className="h-1.5 w-1.5 rounded-full bg-primary" aria-hidden="true" />
            AI-assisted grievance redressal
          </span>

          <h1 className="mt-6 text-pretty text-5xl font-bold leading-[1.05] tracking-tight text-foreground sm:text-6xl">
            Resolve customer grievances by <span className="text-primary">just talking.</span>
          </h1>

          <p className="mt-6 max-w-md text-pretty text-base leading-relaxed text-muted-foreground">
            GRS is a voice-first support platform. An AI agent speaks with your customers, answers from your own
            knowledge base, and logs every complaint automatically — while your team watches it all in real time.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleTryAgent}
              className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-sm transition-colors hover:opacity-90"
            >
              <Mic className="h-4 w-4" aria-hidden="true" />
              {started ? "Agent ready" : "Try the agent"}
            </button>
            <a
              href="#book-demo"
              className="rounded-lg border border-border bg-card px-5 py-3 text-sm font-semibold text-foreground shadow-sm transition-colors hover:bg-muted"
            >
              Book a demo
            </a>
          </div>

          <dl className="mt-12 flex flex-wrap gap-x-12 gap-y-6">
            {STATS.map((stat) => (
              <div key={stat.label}>
                <dt className="sr-only">{stat.label}</dt>
                <dd className="text-2xl font-bold tracking-tight text-foreground">{stat.value}</dd>
                <p className="mt-1 text-sm text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </dl>
        </div>

        <div className="flex justify-center lg:justify-end">
          <LiveCallCard />
        </div>
      </div>
    </section>
  )
}
