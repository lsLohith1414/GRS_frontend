import type { Metadata } from "next"
import Link from "next/link"
import { Waves, Lock } from "lucide-react"
import { AuthForm } from "@/components/auth-form"

export const metadata: Metadata = {
  title: "Log in · GRS",
  description: "Log in or register to continue to the GRS voice-first support platform.",
}

export default function LoginPage() {
  return (
    <main className="grid min-h-screen lg:grid-cols-2">
      {/* Left: brand panel */}
      <section className="relative hidden flex-col justify-between overflow-hidden bg-[linear-gradient(160deg,oklch(0.96_0.03_162),oklch(0.95_0.03_280))] p-10 lg:flex">
        <Link href="/" className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-primary-foreground">
            <Waves className="h-5 w-5" aria-hidden="true" />
          </span>
          <span className="text-lg font-semibold tracking-tight text-foreground">GRS</span>
        </Link>

        <div className="mx-auto flex max-w-md flex-col items-center text-center">
          <div
            className="h-44 w-44 rounded-full bg-[radial-gradient(circle_at_35%_30%,oklch(0.62_0.16_265),oklch(0.56_0.13_162))] shadow-2xl shadow-primary/20"
            aria-hidden="true"
          />
          <h2 className="mt-10 text-3xl font-bold tracking-tight text-foreground text-balance">
            Grievances, resolved by voice.
          </h2>
          <p className="mt-3 leading-relaxed text-muted-foreground text-pretty">
            An AI agent that listens, understands and acts — backed by your own knowledge base.
          </p>
        </div>

        <p className="flex items-center gap-2 text-sm text-muted-foreground">
          <Lock className="h-4 w-4" aria-hidden="true" />
          Encrypted · RBAC · Data residency in India
        </p>
      </section>

      {/* Right: auth form */}
      <section className="flex items-center justify-center bg-background px-6 py-12">
        <AuthForm />
      </section>
    </main>
  )
}
