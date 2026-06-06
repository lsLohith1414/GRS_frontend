import { WorkspaceTopbar } from "@/components/workspace/workspace-topbar"
import { AdminOverview } from "@/components/admin/admin-overview"

export default function AdminDashboardPage() {
  return (
    <>
      <WorkspaceTopbar section="Admin" title="Dashboard" />
      <main className="flex-1 px-8 py-6">
        <AdminOverview />
      </main>
    </>
  )
}
