import { WorkspaceTopbar } from "@/components/workspace/workspace-topbar"
import { GrievanceTickets } from "@/components/staff/grievance-tickets"

export default function StaffTicketsPage() {
  return (
    <>
      <WorkspaceTopbar section="Manager" title="Tickets" />
      <main className="flex-1 overflow-y-auto p-8">
        <GrievanceTickets />
      </main>
    </>
  )
}
