import { WorkspaceTopbar } from "@/components/workspace/workspace-topbar"
import { CustomerHome } from "@/components/workspace/customer-home"

export default function WorkspaceHomePage() {
  return (
    <>
      <WorkspaceTopbar section="Customer" title="Home" />
      <main className="flex-1 overflow-y-auto p-8">
        <CustomerHome />
      </main>
    </>
  )
}
