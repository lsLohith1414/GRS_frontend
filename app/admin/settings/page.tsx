import Link from "next/link"
import { ChevronRight, ShieldCheck, Database, Bell, Layers } from "lucide-react"
import { WorkspaceTopbar } from "@/components/workspace/workspace-topbar"

/**
 * Admin → Settings landing page.
 * PLACEHOLDER: each card links to a future settings sub-section. The detail
 * pages (security, data residency, notifications, integrations) would be
 * implemented and backed by a real config service later.
 */

const SETTINGS = [
  {
    title: "Security & RBAC",
    description: "Roles, permissions, SSO and session policy.",
    href: "/admin/settings/security",
    icon: ShieldCheck,
    iconClass: "bg-secondary text-primary",
  },
  {
    title: "Data & residency",
    description: "Storage region, retention, PII redaction.",
    href: "/admin/settings/data",
    icon: Database,
    iconClass: "bg-[oklch(0.94_0.03_265)] text-[oklch(0.5_0.16_265)]",
  },
  {
    title: "Notifications",
    description: "Escalation alerts, digests, webhooks.",
    href: "/admin/settings/notifications",
    icon: Bell,
    iconClass: "bg-[oklch(0.95_0.05_75)] text-[oklch(0.62_0.14_60)]",
  },
  {
    title: "Integrations",
    description: "ElevenLabs, Sesame, CRM, telephony, Slack.",
    href: "/admin/settings/integrations",
    icon: Layers,
    iconClass: "bg-[oklch(0.94_0.04_290)] text-[oklch(0.52_0.16_285)]",
  },
]

export default function AdminSettingsPage() {
  return (
    <>
      <WorkspaceTopbar section="Admin" title="Settings" />
      <main className="flex-1 px-8 py-6">
        <div className="mb-6">
          <p className="text-xs font-semibold uppercase tracking-wider text-primary">Platform</p>
          <h1 className="mt-1 text-3xl font-bold text-foreground">Settings</h1>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {SETTINGS.map(({ title, description, href, icon: Icon, iconClass }) => (
            <Link
              key={title}
              href={href}
              className="group flex items-center gap-4 rounded-2xl border border-border bg-card p-5 shadow-sm transition-colors hover:border-primary/40"
            >
              <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${iconClass}`}>
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="flex flex-col">
                <span className="text-base font-bold text-foreground">{title}</span>
                <span className="mt-0.5 text-sm text-muted-foreground">{description}</span>
              </span>
              <ChevronRight
                className="ml-auto h-5 w-5 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          ))}
        </div>
      </main>
    </>
  )
}
