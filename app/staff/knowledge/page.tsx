import { WorkspaceTopbar } from "@/components/workspace/workspace-topbar"
import { KnowledgeBase } from "@/components/staff/knowledge-base"

// Manager → Knowledge Base. Routed from the staff sidebar.
// Data is hardcoded in lib/mock-data.ts (no backend wired up yet).
export default function StaffKnowledgePage() {
  return (
    <>
      <WorkspaceTopbar section="Manager" title="Knowledge Base" />
      <main className="flex-1 overflow-y-auto p-8">
        <KnowledgeBase />
      </main>
    </>
  )
}
