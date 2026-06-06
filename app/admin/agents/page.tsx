import { Check } from "lucide-react"
import { WorkspaceTopbar } from "@/components/workspace/workspace-topbar"
import { AgentStudio } from "@/components/admin/agent-studio"

export default function AdminAgentStudioPage() {
  return (
    <>
      <WorkspaceTopbar section="Admin" title="Agent Studio" />
      <main className="flex-1 px-8 py-6">
        <div className="mb-6 flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-primary">Configuration</p>
            <h1 className="mt-1 text-3xl font-bold text-foreground">Agent Studio</h1>
          </div>
          {/* PLACEHOLDER: would publish the agent config via a backend service. */}
          <button
            type="button"
            className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-sm transition-opacity hover:opacity-90"
          >
            <Check className="h-4 w-4" aria-hidden="true" />
            Publish agent
          </button>
        </div>
        <AgentStudio />
      </main>
    </>
  )
}
