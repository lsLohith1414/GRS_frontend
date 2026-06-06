/**
 * Admin actions — BACKEND PLACEHOLDER
 * ------------------------------------
 * These functions are stubs for the future backend integration. They currently
 * only log to the console so the front-end can be built and demoed without a
 * real API or database.
 *
 * When the backend is ready, replace the bodies below with real calls (e.g. a
 * Server Action, a fetch to an internal API route, or a provisioning service).
 */

export type OrganizationModules = {
  voiceAgent: boolean
  ragKnowledgeBase: boolean
  liveTranscripts: boolean
  autoTicketing: boolean
  sentimentAnalysis: boolean
  multiLanguage: boolean
}

export type CreateOrganizationInput = {
  name: string
  industry: string
  plan: string
  seats: number
  region: string
  ownerEmail: string
  modules: OrganizationModules
}

/**
 * Provision a new organization (tenant).
 *
 * TODO(backend): POST this payload to the provisioning service which should:
 *   - create the tenant record + RBAC scope
 *   - allocate an isolated knowledge base
 *   - set data residency based on `region`
 *   - send an invite to `ownerEmail`
 */
export async function createOrganization(input: CreateOrganizationInput): Promise<void> {
  // Placeholder only — no network/database call is made.
  console.log("[v0] createOrganization (stub) called with:", input)
}
