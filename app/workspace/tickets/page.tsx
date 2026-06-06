import { WorkspaceTopbar } from "@/components/workspace/workspace-topbar"
import { MyTickets } from "@/components/workspace/my-tickets"

export default function MyTicketsPage() {
  return (
    <>
      <WorkspaceTopbar section="Customer" title="My Tickets" />
      <main className="flex-1 overflow-y-auto p-8">
        <MyTickets />
      </main>
    </>
  )
}
