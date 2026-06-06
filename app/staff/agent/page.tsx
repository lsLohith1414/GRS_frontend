import { WorkspaceTopbar } from "@/components/workspace/workspace-topbar"
import { TestAgent } from "@/components/staff/test-agent"

// Manager → Test Agent. Routed from the staff sidebar (/staff/agent).
// Data is hardcoded in lib/mock-data.ts (no backend wired up yet).
export default function StaffAgentPage() {
  return (
    <>
      <WorkspaceTopbar section="Manager" title="Test Agent" />
      <main className="flex-1 overflow-y-auto p-8">
        <TestAgent />
      </main>
    </>
  )
}
