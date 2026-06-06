import { WorkspaceTopbar } from "@/components/workspace/workspace-topbar"
import { CreateOrganization } from "@/components/admin/create-organization"

export default function AdminOrganizationsPage() {
  return (
    <>
      <WorkspaceTopbar section="Admin" title="Organizations" />
      <main className="flex-1 px-8 py-6">
        <CreateOrganization />
      </main>
    </>
  )
}
