/* =============================================================================
 * agent-service.ts
 * -----------------------------------------------------------------------------
 * PLACEHOLDER SERVICE — FOR FUTURE BACKEND CONNECTION ONLY.
 *
 * Returns hardcoded data so the live-call UI works without a backend.
 * When connecting a real backend, replace the mock returns with the
 * commented-out `apiRequest(...)` / websocket calls below.
 * ========================================================================== */

import type { ConversationTurn, Ticket } from "@/lib/types"
// import { apiRequest } from "@/lib/api-client" // <- uncomment when backend is ready

export async function startAgentSession(): Promise<{ sessionId: string }> {
  // FUTURE BACKEND CALL:
  // return apiRequest<{ sessionId: string }>("/agent/session", { method: "POST" })

  // Hardcoded mock response (no backend):
  return { sessionId: "sess_demo" }
}

export async function getConversation(): Promise<ConversationTurn[]> {
  // FUTURE BACKEND CALL:
  // Subscribe to a websocket / SSE stream for real-time conversation turns.

  // Hardcoded mock conversation (no backend):
  return [
    {
      id: "1",
      role: "agent",
      text: "I've raised a refund of ₹1,299 and logged ticket GRS-1042. You'll get an email shortly.",
      createdAt: new Date().toISOString(),
    },
  ]
}

export async function getTickets(): Promise<Ticket[]> {
  // FUTURE BACKEND CALL:
  // return apiRequest<Ticket[]>("/tickets")

  // Hardcoded mock tickets (no backend):
  return [{ id: "GRS-1042", title: "Refund request", category: "Billing", age: "2m ago", status: "Resolved" }]
}
