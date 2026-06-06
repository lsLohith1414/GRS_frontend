// Auth service — PLACEHOLDER for future backend connection.
//
// Everything here is hardcoded/mocked so the UI works without a backend.
// When a real backend exists, replace the mock bodies with calls to
// `apiRequest(...)` from "@/lib/api-client" (e.g. POST /auth/login,
// POST /auth/register, POST /auth/logout) and return the real AuthUser.

import type { AuthUser, LoginCredentials, RegisterCredentials } from "@/lib/types"

/**
 * Mock login. Accepts any email/password (demo mode) and echoes back a
 * fake authenticated user based on the selected role.
 *
 * Future backend wiring:
 *   return apiRequest<AuthUser>("/auth/login", { method: "POST", body: credentials })
 */
export async function login(credentials: LoginCredentials): Promise<AuthUser> {
  await new Promise((r) => setTimeout(r, 400)) // simulate latency
  return {
    id: "demo-user",
    name: credentials.email.split("@")[0] || "Demo user",
    email: credentials.email,
    role: credentials.role,
  }
}

/**
 * Mock registration. Same shape as login.
 *
 * Future backend wiring:
 *   return apiRequest<AuthUser>("/auth/register", { method: "POST", body: credentials })
 */
export async function register(credentials: RegisterCredentials): Promise<AuthUser> {
  await new Promise((r) => setTimeout(r, 400))
  return {
    id: "demo-user",
    name: credentials.name,
    email: credentials.email,
    role: credentials.role,
  }
}

/** Maps a role to its destination workspace route. */
export function workspaceRouteForRole(role: AuthUser["role"]): string {
  switch (role) {
    case "admin":
      return "/admin"
    case "manager":
      return "/staff"
    default:
      return "/workspace"
  }
}
