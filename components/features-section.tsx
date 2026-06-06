import { Mic, BookOpen, TicketCheck } from "lucide-react"
import { FEATURES } from "@/lib/content"
import type { Feature } from "@/lib/types"

const ICONS = {
  mic: Mic,
  book: BookOpen,
  ticket: TicketCheck,
} as const

function FeatureCard({ feature }: { feature: Feature }) {
  const Icon = ICONS[feature.icon]
  return (
    <div className="rounded-2xl border border-border/60 bg-card p-7 shadow-lg shadow-foreground/5">
      <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-secondary text-primary">
        <Icon className="h-5 w-5" aria-hidden="true" />
      </span>
      <h3 className="mt-5 text-lg font-semibold text-foreground">{feature.title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{feature.description}</p>
    </div>
  )
}

export function FeaturesSection() {
  return (
    <section id="how-it-works" className="mx-auto max-w-7xl px-6 py-20">
      <div className="text-center">
        <p className="text-xs font-semibold uppercase tracking-widest text-primary">Everything in one platform</p>
        <h2 className="mt-3 text-pretty text-4xl font-bold tracking-tight text-foreground">Built for support teams</h2>
      </div>

      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {FEATURES.map((feature) => (
          <FeatureCard key={feature.id} feature={feature} />
        ))}
      </div>
    </section>
  )
}
