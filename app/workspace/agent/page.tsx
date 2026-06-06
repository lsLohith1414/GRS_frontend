import { WorkspaceTopbar } from "@/components/workspace/workspace-topbar"
import { TalkToAgent } from "@/components/workspace/talk-to-agent"

export default function TalkToAgentPage() {
  return (
    <>
      <WorkspaceTopbar section="Customer" title="Talk to Agent" />
      <main className="flex-1 overflow-y-auto p-8">
        <TalkToAgent />
      </main>
    </>
  )
}
