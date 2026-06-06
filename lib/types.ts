// Shared domain types for the GRS platform.

export interface Stat {
  value: string
  label: string
}

export interface Feature {
  id: string
  title: string
  description: string
  icon: "mic" | "book" | "ticket"
}

export interface NavLink {
  label: string
  href: string
}

/** Payload sent when a visitor requests a product demo. */
export interface DemoRequest {
  name: string
  email: string
  company?: string
  message?: string
}

/** A single turn in a live agent conversation. */
export interface ConversationTurn {
  id: string
  role: "agent" | "customer"
  text: string
  createdAt: string
}

/** Lifecycle status of a grievance ticket. */
export type TicketStatus = "In Progress" | "Resolved" | "Closed" | "Open" | "Escalated"

/** A grievance ticket created by the AI agent. */
export interface Ticket {
  id: string
  title: string
  category: string
  /** Human-readable relative time, e.g. "2m ago". */
  age: string
  status: TicketStatus
}

export interface ApiResponse<T> {
  data: T
  error: string | null
}

/** Role a user signs in as. Drives which workspace they land in. */
export type UserRole = "customer" | "manager" | "admin"

/** Credentials submitted from the login form. */
export interface LoginCredentials {
  email: string
  password: string
  role: UserRole
}

/** Fields submitted from the register form. */
export interface RegisterCredentials extends LoginCredentials {
  name: string
}

/** Authenticated user returned by the auth service. */
export interface AuthUser {
  id: string
  name: string
  email: string
  role: UserRole
}
