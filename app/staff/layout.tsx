import type { ReactNode } from "react"
import { StaffSidebar } from "@/components/staff/staff-sidebar"

export default function StaffLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen bg-background">
      <StaffSidebar />
      <div className="flex min-w-0 flex-1 flex-col">{children}</div>
    </div>
  )
}
