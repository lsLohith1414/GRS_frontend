/* =============================================================================
 * demo-service.ts
 * -----------------------------------------------------------------------------
 * PLACEHOLDER SERVICE — FOR FUTURE BACKEND CONNECTION ONLY.
 *
 * This file currently returns hardcoded/mock data so the UI works without any
 * backend or database. When you are ready to connect a real backend, replace
 * the mock returns below with the commented-out `apiRequest(...)` calls and set
 * NEXT_PUBLIC_API_BASE_URL to point at your Node/Express (or any) API.
 * ========================================================================== */

import type { DemoRequest } from "@/lib/types"
// import { apiRequest } from "@/lib/api-client" // <- uncomment when backend is ready

export async function submitDemoRequest(payload: DemoRequest): Promise<{ id: string }> {
  // FUTURE BACKEND CALL:
  // return apiRequest<{ id: string }>("/demo-requests", { method: "POST", body: payload })

  // Hardcoded mock response (no backend):
  return { id: `demo_${payload.email}` }
}

export async function startTrial(email: string): Promise<{ id: string }> {
  // FUTURE BACKEND CALL:
  // return apiRequest<{ id: string }>("/trials", { method: "POST", body: { email } })

  // Hardcoded mock response (no backend):
  return { id: `trial_${email}` }
}
