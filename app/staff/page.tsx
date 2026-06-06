import { WorkspaceTopbar } from "@/components/workspace/workspace-topbar"
import { OperationsDashboard } from "@/components/staff/operations-dashboard"

export default function StaffDashboardPage() {
  return (
    <>
      <WorkspaceTopbar section="Manager" title="Dashboard" />
      <main className="flex-1 overflow-y-auto p-8">
        <OperationsDashboard />
      </main>
    </>
  )
}
