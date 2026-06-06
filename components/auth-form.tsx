"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Mail, Lock, User, Users, ShieldCheck, ArrowRight } from "lucide-react"
import type { UserRole } from "@/lib/types"
import { login, register, workspaceRouteForRole } from "@/services/auth-service"

type Mode = "login" | "register"

const ROLES: { value: UserRole; label: string; icon: typeof User }[] = [
  { value: "customer", label: "Customer", icon: User },
  { value: "manager", label: "Manager / Staff", icon: Users },
  { value: "admin", label: "Admin", icon: ShieldCheck },
]

export function AuthForm() {
  const router = useRouter()
  const [mode, setMode] = useState<Mode>("login")
  const [role, setRole] = useState<UserRole>("customer")
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    try {
      const user =
        mode === "login"
          ? await login({ email, password, role })
          : await register({ name, email, password, role })
      // Demo: route to the workspace matching the selected role.
      router.push(workspaceRouteForRole(user.role))
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="w-full max-w-md">
      <h1 className="text-4xl font-bold tracking-tight text-foreground text-balance">
        {mode === "login" ? "Welcome back" : "Create your account"}
      </h1>
      <p className="mt-2 text-muted-foreground">
        {mode === "login" ? "Log in to continue to GRS." : "Register to get started with GRS."}
      </p>

      {/* Mode toggle */}
      <div className="mt-6 grid grid-cols-2 gap-1 rounded-xl border border-border bg-card p-1 shadow-sm">
        {(["login", "register"] as Mode[]).map((m) => (
          <button
            key={m}
            type="button"
            onClick={() => setMode(m)}
            className={`rounded-lg px-4 py-2.5 text-sm font-semibold transition-colors ${
              mode === m ? "bg-primary text-primary-foreground shadow-sm" : "text-foreground hover:bg-muted"
            }`}
          >
            {m === "login" ? "Log in" : "Register"}
          </button>
        ))}
      </div>

      <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-5">
        {mode === "register" && (
          <Field label="Name" icon={User}>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Jane Cooper"
              className="w-full bg-transparent text-sm text-foreground outline-none placeholder:text-muted-foreground"
            />
          </Field>
        )}

        <Field label="Email" icon={Mail}>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@company.com"
            className="w-full bg-transparent text-sm text-foreground outline-none placeholder:text-muted-foreground"
          />
        </Field>

        <Field label="Password" icon={Lock}>
          <input
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            className="w-full bg-transparent text-sm text-foreground outline-none placeholder:text-muted-foreground"
          />
        </Field>

        {/* Role selector */}
        <fieldset>
          <legend className="text-sm font-semibold text-foreground">I am signing in as</legend>
          <div className="mt-2 grid grid-cols-3 gap-2">
            {ROLES.map(({ value, label, icon: Icon }) => (
              <button
                key={value}
                type="button"
                onClick={() => setRole(value)}
                aria-pressed={role === value}
                className={`flex flex-col items-center gap-1.5 rounded-xl border px-2 py-3 text-center transition-colors ${
                  role === value
                    ? "border-primary bg-secondary text-secondary-foreground"
                    : "border-border bg-card text-foreground hover:bg-muted"
                }`}
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
                <span className="text-xs font-semibold leading-tight">{label}</span>
              </button>
            ))}
          </div>
        </fieldset>

        <button
          type="submit"
          disabled={loading}
          className="mt-1 inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3.5 text-sm font-semibold text-primary-foreground shadow-sm transition-colors hover:opacity-90 disabled:opacity-60"
        >
          {loading ? "Please wait…" : mode === "login" ? "Log in" : "Create account"}
          {!loading && <ArrowRight className="h-4 w-4" aria-hidden="true" />}
        </button>

        <p className="text-xs text-muted-foreground">
          Demo · any details work. You&apos;ll enter the {role === "customer" ? "customer" : role} workspace.
        </p>
      </form>
    </div>
  )
}

function Field({
  label,
  icon: Icon,
  children,
}: {
  label: string
  icon: typeof User
  children: React.ReactNode
}) {
  return (
    <label className="block">
      <span className="text-sm font-semibold text-foreground">{label}</span>
      <span className="mt-2 flex items-center gap-2.5 rounded-xl border border-border bg-card px-3.5 py-3 shadow-sm focus-within:border-primary focus-within:ring-2 focus-within:ring-ring/30">
        <Icon className="h-4 w-4 shrink-0 text-muted-foreground" aria-hidden="true" />
        {children}
      </span>
    </label>
  )
}
