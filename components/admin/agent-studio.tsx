"use client"

import { useState } from "react"
import { Volume2, Bot, ShieldCheck, BookOpen, Check } from "lucide-react"
import { AGENT_STUDIO_CONFIG } from "@/lib/mock-data"

/**
 * Admin "Agent Studio" — configure the voice agent before publishing.
 *
 * All state is local and seeded from AGENT_STUDIO_CONFIG (lib/mock-data.ts).
 * PLACEHOLDER: "Publish agent" and slider/toggle changes would persist through
 * a config service (see lib/admin-actions.ts) in production. No backend here.
 */
export function AgentStudio() {
  const cfg = AGENT_STUDIO_CONFIG
  const [selectedVoice, setSelectedVoice] = useState(cfg.selectedVoice)
  const [warmth, setWarmth] = useState(cfg.warmth)
  const [formality, setFormality] = useState(cfg.formality)
  const [persona, setPersona] = useState(cfg.persona)
  const [guardrails, setGuardrails] = useState(cfg.guardrails)

  const toggleGuardrail = (id: string) =>
    setGuardrails((prev) => prev.map((g) => (g.id === id ? { ...g, enabled: !g.enabled } : g)))

  return (
    <div className="grid gap-6 lg:grid-cols-[1.5fr_1fr]">
      {/* Left column */}
      <div className="flex flex-col gap-6">
        {/* Voice */}
        <section className="rounded-2xl border border-border bg-card p-6 shadow-sm">
          <h2 className="flex items-center gap-2 text-base font-bold text-foreground">
            <Volume2 className="h-4 w-4 text-primary" aria-hidden="true" />
            Voice
          </h2>
          <div className="mt-5 grid grid-cols-3 gap-3">
            {cfg.voices.map((voice) => {
              const active = voice.id === selectedVoice
              return (
                <button
                  key={voice.id}
                  type="button"
                  onClick={() => setSelectedVoice(voice.id)}
                  aria-pressed={active}
                  className={`flex flex-col items-center rounded-xl border px-3 py-4 text-center transition-colors ${
                    active
                      ? "border-primary bg-secondary"
                      : "border-border bg-card hover:bg-muted"
                  }`}
                >
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-secondary text-primary">
                    <Volume2 className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="mt-2 text-sm font-bold text-foreground">{voice.name}</span>
                  <span className="mt-1 text-[11px] text-muted-foreground">{voice.descriptor}</span>
                </button>
              )
            })}
          </div>
        </section>

        {/* Persona & tone */}
        <section className="rounded-2xl border border-border bg-card p-6 shadow-sm">
          <h2 className="flex items-center gap-2 text-base font-bold text-foreground">
            <Bot className="h-4 w-4 text-primary" aria-hidden="true" />
            Persona &amp; tone
          </h2>
          <textarea
            value={persona}
            onChange={(e) => setPersona(e.target.value)}
            rows={3}
            className="mt-4 w-full resize-none rounded-xl border border-border bg-card px-4 py-3 text-sm leading-relaxed text-foreground outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
          />
          <div className="mt-5 grid grid-cols-2 gap-6">
            <Slider label="Warmth" value={warmth} onChange={setWarmth} />
            <Slider label="Formality" value={formality} onChange={setFormality} />
          </div>
        </section>

        {/* Guardrails & escalation */}
        <section className="rounded-2xl border border-border bg-card p-6 shadow-sm">
          <h2 className="flex items-center gap-2 text-base font-bold text-foreground">
            <ShieldCheck className="h-4 w-4 text-primary" aria-hidden="true" />
            Guardrails &amp; escalation
          </h2>
          <ul className="mt-5 flex flex-col gap-4">
            {guardrails.map((g) => (
              <li key={g.id} className="flex items-center justify-between gap-4">
                <span className="text-sm text-foreground">{g.label}</span>
                <Toggle checked={g.enabled} onChange={() => toggleGuardrail(g.id)} label={g.label} />
              </li>
            ))}
          </ul>
        </section>
      </div>

      {/* Right column */}
      <div className="flex flex-col gap-6">
        {/* Linked knowledge */}
        <section className="rounded-2xl border border-border bg-card p-6 shadow-sm">
          <h2 className="flex items-center gap-2 text-base font-bold text-foreground">
            <BookOpen className="h-4 w-4 text-primary" aria-hidden="true" />
            Linked knowledge
          </h2>
          <ul className="mt-5 flex flex-col gap-4">
            {cfg.linkedKnowledge.map((item) => (
              <li key={item} className="flex items-center gap-3">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-secondary text-primary">
                  <Check className="h-3 w-3" aria-hidden="true" />
                </span>
                <span className="text-sm font-medium text-foreground">{item}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Greeting preview */}
        <section className="rounded-2xl border border-border bg-card p-6 shadow-sm">
          <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
            Greeting preview
          </p>
          <div className="mt-4 flex items-start gap-4">
            <span
              className="h-14 w-14 shrink-0 rounded-full bg-[radial-gradient(circle_at_35%_30%,oklch(0.62_0.16_265),oklch(0.56_0.13_162))]"
              aria-hidden="true"
            />
            <div className="flex-1 rounded-xl border border-border bg-muted px-4 py-3">
              <span className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                {cfg.greeting.speaker}
              </span>
              <p className="mt-1 text-sm leading-relaxed text-foreground">{cfg.greeting.text}</p>
            </div>
          </div>
          <div className="mt-4 flex items-center justify-between">
            <span className="font-mono text-xs text-muted-foreground">
              {cfg.greeting.languages.join(" · ")}
            </span>
            <span className="font-mono text-xs text-muted-foreground">
              ~{cfg.greeting.firstTokenMs}ms first token
            </span>
          </div>
        </section>
      </div>
    </div>
  )
}

function Slider({
  label,
  value,
  onChange,
}: {
  label: string
  value: number
  onChange: (v: number) => void
}) {
  return (
    <div>
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-foreground">{label}</span>
        <span className="text-sm font-semibold text-primary">{value}%</span>
      </div>
      <input
        type="range"
        min={0}
        max={100}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        aria-label={label}
        className="mt-2 h-1.5 w-full cursor-pointer appearance-none rounded-full bg-muted accent-primary [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-primary"
        style={{
          background: `linear-gradient(to right, var(--primary) ${value}%, var(--muted) ${value}%)`,
        }}
      />
    </div>
  )
}

function Toggle({
  checked,
  onChange,
  label,
}: {
  checked: boolean
  onChange: () => void
  label: string
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={onChange}
      className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors ${
        checked ? "bg-primary" : "bg-muted-foreground/30"
      }`}
    >
      <span
        className={`inline-block h-5 w-5 transform rounded-full bg-card shadow transition-transform ${
          checked ? "translate-x-5" : "translate-x-0.5"
        }`}
      />
    </button>
  )
}
