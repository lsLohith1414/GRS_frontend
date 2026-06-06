"use client"

/**
 * Admin → Organizations → Create Organization
 *
 * Front-end only. All state is local and resets on reload. The submit handler
 * is a placeholder — see `createOrganization` in `lib/admin-actions.ts` for the
 * stub where the real provisioning API call should be wired in.
 */

import { useState } from "react"
import { Building2, ShieldCheck } from "lucide-react"
import { Button } from "@/components/ui/button"
import { createOrganization } from "@/lib/admin-actions"

const INDUSTRIES = [
  "Retail & E-commerce",
  "Banking & Finance",
  "Healthcare",
  "Telecom",
  "Logistics",
  "Government",
]

const PLANS = ["Starter", "Growth", "Enterprise"]

const REGIONS = [
  { label: "India (Mumbai)", short: "Mumbai (ap-south-1)" },
  { label: "US East (N. Virginia)", short: "N. Virginia (us-east-1)" },
  { label: "EU (Frankfurt)", short: "Frankfurt (eu-central-1)" },
  { label: "Asia Pacific (Singapore)", short: "Singapore (ap-southeast-1)" },
]

type ModuleKey =
  | "voiceAgent"
  | "ragKnowledgeBase"
  | "liveTranscripts"
  | "autoTicketing"
  | "sentimentAnalysis"
  | "multiLanguage"

const MODULES: { key: ModuleKey; label: string }[] = [
  { key: "voiceAgent", label: "Voice Agent" },
  { key: "ragKnowledgeBase", label: "RAG Knowledge Base" },
  { key: "liveTranscripts", label: "Live transcripts" },
  { key: "autoTicketing", label: "Auto-ticketing" },
  { key: "sentimentAnalysis", label: "Sentiment analysis" },
  { key: "multiLanguage", label: "Multi-language" },
]

export function CreateOrganization() {
  const [name, setName] = useState("")
  const [industry, setIndustry] = useState(INDUSTRIES[0])
  const [plan, setPlan] = useState("Enterprise")
  const [seats, setSeats] = useState("50")
  const [region, setRegion] = useState(REGIONS[0].label)
  const [ownerEmail, setOwnerEmail] = useState("")
  const [modules, setModules] = useState<Record<ModuleKey, boolean>>({
    voiceAgent: true,
    ragKnowledgeBase: true,
    liveTranscripts: true,
    autoTicketing: true,
    sentimentAnalysis: false,
    multiLanguage: false,
  })

  const enabledCount = Object.values(modules).filter(Boolean).length
  const regionShort = REGIONS.find((r) => r.label === region)?.short ?? region
  const previewName = name.trim() || "Acme Retail Pvt. Ltd."
  const previewInitial = previewName.charAt(0).toUpperCase()

  function toggle(key: ModuleKey) {
    setModules((prev) => ({ ...prev, [key]: !prev[key] }))
  }

  function handleSubmit() {
    // Placeholder: front-end only. Wire to the provisioning backend later.
    createOrganization({ name, industry, plan, seats: Number(seats), region, ownerEmail, modules })
  }

  function handleCancel() {
    setName("")
    setOwnerEmail("")
  }

  return (
    <div>
      <p className="text-xs font-semibold uppercase tracking-wider text-primary">Provisioning</p>
      <h1 className="mt-1 text-3xl font-bold text-foreground text-balance">Create Organization</h1>

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_380px]">
        {/* Form card */}
        <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
          <div className="flex flex-col gap-5">
            <Field label="Organization name">
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Acme Retail Pvt. Ltd."
                className="h-11 w-full rounded-lg border border-input bg-background px-3.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-ring focus:outline-none focus:ring-2 focus:ring-ring/30"
              />
            </Field>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <Field label="Industry">
                <SelectInput value={industry} onChange={setIndustry} options={INDUSTRIES} />
              </Field>
              <Field label="Plan">
                <SelectInput value={plan} onChange={setPlan} options={PLANS} />
              </Field>
              <Field label="Seats">
                <input
                  type="number"
                  min={1}
                  value={seats}
                  onChange={(e) => setSeats(e.target.value)}
                  className="h-11 w-full rounded-lg border border-input bg-background px-3.5 text-sm text-foreground focus:border-ring focus:outline-none focus:ring-2 focus:ring-ring/30"
                />
              </Field>
              <Field label="Region">
                <SelectInput
                  value={region}
                  onChange={setRegion}
                  options={REGIONS.map((r) => r.label)}
                />
              </Field>
            </div>

            <Field label="Owner email">
              <input
                type="email"
                value={ownerEmail}
                onChange={(e) => setOwnerEmail(e.target.value)}
                placeholder="admin@acme.io"
                className="h-11 w-full rounded-lg border border-input bg-background px-3.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-ring focus:outline-none focus:ring-2 focus:ring-ring/30"
              />
            </Field>

            <div className="mt-1 border-t border-border pt-5">
              <p className="text-sm font-semibold text-foreground">Enabled modules</p>
              <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {MODULES.map(({ key, label }) => (
                  <ModuleToggle
                    key={key}
                    label={label}
                    enabled={modules[key]}
                    onToggle={() => toggle(key)}
                  />
                ))}
              </div>
            </div>

            <div className="mt-1 flex items-center gap-3">
              <Button onClick={handleSubmit} className="h-11 gap-2 rounded-lg px-5">
                <Building2 className="h-4 w-4" aria-hidden="true" />
                Create organization
              </Button>
              <Button
                onClick={handleCancel}
                variant="outline"
                className="h-11 rounded-lg border-border px-5"
              >
                Cancel
              </Button>
            </div>
          </div>
        </div>

        {/* Preview card */}
        <div className="rounded-2xl border border-border bg-card p-6 shadow-sm self-start">
          <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Preview</p>

          <div className="mt-4 flex items-center gap-3">
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[oklch(0.55_0.16_280)] text-lg font-bold text-primary-foreground">
              {previewInitial}
            </span>
            <div className="flex flex-col leading-tight">
              <span className="text-lg font-bold text-foreground">{previewName}</span>
              <span className="text-sm text-muted-foreground">
                {industry} · {region.split(" (")[0]}
              </span>
            </div>
          </div>

          <dl className="mt-5 flex flex-col gap-3 border-t border-border pt-5 text-sm">
            <SummaryRow label="Plan" value={plan} />
            <SummaryRow label="Seats" value={seats || "0"} />
            <SummaryRow label="Modules" value={`${enabledCount} enabled`} />
            <SummaryRow label="Region" value={regionShort} />
          </dl>

          <div className="mt-5 flex items-start gap-2.5 rounded-xl bg-secondary p-3.5">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
            <p className="text-sm leading-relaxed text-secondary-foreground">
              An isolated tenant with its own knowledge base, RBAC scope and data residency is
              provisioned.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="flex flex-col gap-2">
      <span className="text-sm font-semibold text-foreground">{label}</span>
      {children}
    </label>
  )
}

function SelectInput({
  value,
  onChange,
  options,
}: {
  value: string
  onChange: (v: string) => void
  options: string[]
}) {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="h-11 w-full rounded-lg border border-input bg-background px-3 text-sm text-foreground focus:border-ring focus:outline-none focus:ring-2 focus:ring-ring/30"
    >
      {options.map((opt) => (
        <option key={opt} value={opt}>
          {opt}
        </option>
      ))}
    </select>
  )
}

function ModuleToggle({
  label,
  enabled,
  onToggle,
}: {
  label: string
  enabled: boolean
  onToggle: () => void
}) {
  return (
    <button
      type="button"
      onClick={onToggle}
      className="flex items-center justify-between rounded-lg border border-border bg-background px-3.5 py-2.5 text-left transition-colors hover:bg-muted"
    >
      <span className="text-sm font-medium text-foreground">{label}</span>
      <span
        role="switch"
        aria-checked={enabled}
        aria-label={label}
        className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors ${
          enabled ? "bg-primary" : "bg-muted-foreground/30"
        }`}
      >
        <span
          className={`inline-block h-5 w-5 transform rounded-full bg-background shadow transition-transform ${
            enabled ? "translate-x-[22px]" : "translate-x-0.5"
          }`}
        />
      </span>
    </button>
  )
}

function SummaryRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between">
      <dt className="text-muted-foreground">{label}</dt>
      <dd className="font-bold text-foreground">{value}</dd>
    </div>
  )
}
