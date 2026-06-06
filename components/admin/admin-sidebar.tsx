"use client"

import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { Mic, LayoutGrid, Users as UsersIcon, Building2, Bot, BookOpen, Settings, User, ShieldCheck } from "lucide-react"
import { CURRENT_ADMIN } from "@/lib/mock-data"

const NAV = [
  { label: "Dashboard", href: "/admin", icon: LayoutGrid },
  { label: "Users", href: "/admin/users", icon: UsersIcon },
  { label: "Organizations", href: "/admin/organizations", icon: Building2 },
  { label: "Agent Studio", href: "/admin/agents", icon: Bot },
  { label: "Knowledge Base", href: "/admin/knowledge", icon: BookOpen },
  { label: "Settings", href: "/admin/settings", icon: Settings },
]

const ROLES = [
  { label: "Customer", route: "/workspace", icon: User },
  { label: "Manager", route: "/staff", icon: UsersIcon },
  { label: "Admin", route: "/admin", icon: ShieldCheck },
]

export function AdminSidebar() {
  const pathname = usePathname()
  const router = useRouter()

  return (
    <aside className="flex w-64 shrink-0 flex-col border-r border-border bg-card">
      {/* Brand */}
      <div className="flex items-center gap-2.5 px-6 py-5">
        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[oklch(0.6_0.16_265)] to-[oklch(0.62_0.14_162)] text-primary-foreground">
          <Mic className="h-4 w-4" aria-hidden="true" />
        </span>
        <span className="flex flex-col leading-none">
          <span className="text-lg font-bold text-foreground">GRS</span>
          <span className="mt-1 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
            Grievance Redressal
          </span>
        </span>
      </div>

      {/* Nav */}
      <nav className="flex flex-col gap-1 px-3 py-2" aria-label="Primary">
        {NAV.map(({ label, href, icon: Icon }) => {
          const active = pathname === href
          return (
            <Link
              key={href}
              href={href}
              className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition-colors ${
                active
                  ? "bg-secondary text-secondary-foreground"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              }`}
            >
              <Icon className="h-5 w-5" aria-hidden="true" />
              {label}
            </Link>
          )
        })}
      </nav>

      <div className="mt-auto px-3 pb-4">
        {/* Role switcher (demo) */}
        <div className="rounded-xl border border-border p-2">
          <p className="px-2 py-1 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
            View as (demo)
          </p>
          <div className="flex flex-col gap-1">
            {ROLES.map(({ label, route, icon: Icon }) => {
              const active = route === "/admin"
              return (
                <button
                  key={label}
                  type="button"
                  onClick={() => router.push(route)}
                  className={`flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-semibold transition-colors ${
                    active
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:bg-muted hover:text-foreground"
                  }`}
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                  {label}
                </button>
              )
            })}
          </div>
        </div>

        {/* User chip */}
        <div className="mt-3 flex items-center gap-3 px-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[oklch(0.55_0.16_280)] text-xs font-bold text-primary-foreground">
            {CURRENT_ADMIN.initials}
          </span>
          <span className="flex flex-col leading-tight">
            <span className="text-sm font-semibold text-foreground">{CURRENT_ADMIN.name}</span>
            <span className="text-xs text-muted-foreground">
              {CURRENT_ADMIN.role} · {CURRENT_ADMIN.org}
            </span>
          </span>
        </div>
      </div>
    </aside>
  )
}
