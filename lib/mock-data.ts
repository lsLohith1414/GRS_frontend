// Mock data — PLACEHOLDER for future backend connection.
//
// All values are hardcoded so the UI works without a backend or DB.
// When a real backend exists, fetch these via services that call
// `apiRequest(...)` from "@/lib/api-client" instead of importing these consts.

import type { Ticket } from "@/lib/types"

/** Currently "signed in" demo customer. */
export const CURRENT_CUSTOMER = {
  name: "Goku Reddy",
  firstName: "Goku",
  role: "Customer",
  org: "Acme Retail",
  initials: "GR",
}

/** Headline stats shown on the customer home page. */
export const CUSTOMER_STATS = [
  { label: "Avg. resolution", value: "2m 41s", icon: "clock" as const },
  { label: "Resolved tickets", value: "11", icon: "check" as const },
  { label: "CSAT given", value: "4.8 / 5", icon: "star" as const },
]

/** Recent grievances for the signed-in customer. */
export const RECENT_GRIEVANCES: Ticket[] = [
  {
    id: "GRS-1042",
    title: "Duplicate charge on order #48213",
    category: "Billing",
    age: "2m ago",
    status: "In Progress",
  },
  {
    id: "GRS-1033",
    title: "How do I change my address?",
    category: "Account",
    age: "3h ago",
    status: "Resolved",
  },
  {
    id: "GRS-1030",
    title: "Subscription cancellation",
    category: "Billing",
    age: "5h ago",
    status: "Resolved",
  },
  {
    id: "GRS-1024",
    title: "Coupon code not applied",
    category: "Billing",
    age: "1d ago",
    status: "Closed",
  },
]

/** Live-transcript turns for the "Talk to Agent" demo call. */
export const CALL_TRANSCRIPT: { speaker: "aria" | "customer"; text: string }[] = [
  { speaker: "aria", text: "Hi! Thanks for contacting GRS. I'm Aria, your virtual assistant. How can I help today?" },
  { speaker: "customer", text: "I was charged twice for order #48213." },
  { speaker: "aria", text: "Sorry about that. I can see two charges of ₹1,299. I'll raise a refund right away." },
  { speaker: "customer", text: "How long will the refund take?" },
]

/** Currently "signed in" demo manager. */
export const CURRENT_MANAGER = {
  name: "Manish Kumar",
  firstName: "Manish",
  role: "Manager",
  org: "Acme Retail",
  initials: "MK",
}

/** KPI stat cards on the manager Operations Dashboard. */
export const MANAGER_KPIS = [
  { label: "Calls handled", value: "2,135", delta: "+12%", trend: "up" as const, icon: "phone" as const },
  { label: "Avg. handle time", value: "2m 41s", delta: "-18%", trend: "up" as const, icon: "clock" as const },
  { label: "Resolution rate", value: "89.4%", delta: "+4%", trend: "up" as const, icon: "check" as const },
  { label: "CSAT", value: "4.6 / 5", delta: "+0.2", trend: "up" as const, icon: "star" as const },
]

/** "Calls vs Resolved" line chart — one point per weekday. */
export const CALLS_VS_RESOLVED: { day: string; calls: number; resolved: number }[] = [
  { day: "Mon", calls: 280, resolved: 250 },
  { day: "Tue", calls: 320, resolved: 300 },
  { day: "Wed", calls: 300, resolved: 290 },
  { day: "Thu", calls: 360, resolved: 340 },
  { day: "Fri", calls: 430, resolved: 400 },
  { day: "Sat", calls: 390, resolved: 380 },
  { day: "Sun", calls: 360, resolved: 350 },
]

/** "By category" donut chart segments. */
export const CALLS_BY_CATEGORY: { label: string; value: number; color: string }[] = [
  { label: "Billing", value: 38, color: "oklch(0.56 0.13 162)" },
  { label: "Delivery", value: 27, color: "oklch(0.6 0.16 265)" },
  { label: "Technical", value: 19, color: "oklch(0.75 0.15 70)" },
  { label: "Account", value: 16, color: "oklch(0.68 0.12 300)" },
]

/** "Avg. handle time (min)" bar chart, one bar per week. */
export const HANDLE_TIME_BY_WEEK: { week: string; minutes: number }[] = [
  { week: "W1", minutes: 4.2 },
  { week: "W2", minutes: 3.8 },
  { week: "W3", minutes: 3.5 },
  { week: "W4", minutes: 3.0 },
  { week: "W5", minutes: 2.8 },
  { week: "W6", minutes: 2.5 },
]

/** "Needs attention" tickets surfaced to the manager. */
export const NEEDS_ATTENTION: (Ticket & { dot: string })[] = [
  { id: "GRS-1039", title: "Refund not received yet", category: "Billing", age: "", status: "Escalated", dot: "oklch(0.62 0.2 25)" },
  { id: "GRS-1036", title: "App crashes on checkout", category: "Technical", age: "", status: "Open", dot: "oklch(0.6 0.16 265)" },
  { id: "GRS-1041", title: "Wrong item delivered", category: "Delivery", age: "", status: "Open", dot: "oklch(0.6 0.16 265)" },
  { id: "GRS-1028", title: "Damaged product received", category: "Delivery", age: "", status: "In Progress", dot: "oklch(0.75 0.15 70)" },
]

/** Priority levels with their dot colors for the manager tickets table. */
export const PRIORITY_COLORS: Record<string, string> = {
  Urgent: "oklch(0.62 0.2 25)",
  High: "oklch(0.75 0.15 70)",
  Medium: "oklch(0.6 0.16 265)",
  Low: "oklch(0.7 0.02 250)",
}

/** Full grievance ticket queue shown to managers on /staff/tickets. */
export const MANAGER_TICKETS: {
  id: string
  subject: string
  customer: string
  channel: "Voice" | "Chat"
  category: string
  priority: "Urgent" | "High" | "Medium" | "Low"
  status: TicketStatus
  agent: string
  created: string
}[] = [
  { id: "GRS-1042", subject: "Duplicate charge on order #48213", customer: "Goku R.", channel: "Voice", category: "Billing", priority: "Medium", status: "In Progress", agent: "Aria (AI)", created: "2m ago" },
  { id: "GRS-1041", subject: "Wrong item delivered", customer: "Anita S.", channel: "Voice", category: "Delivery", priority: "High", status: "Open", agent: "Aria (AI)", created: "18m ago" },
  { id: "GRS-1039", subject: "Refund not received yet", customer: "Rahul M.", channel: "Voice", category: "Billing", priority: "High", status: "Escalated", agent: "Manish K.", created: "1h ago" },
  { id: "GRS-1036", subject: "App crashes on checkout", customer: "Priya V.", channel: "Chat", category: "Technical", priority: "Urgent", status: "Open", agent: "Aria (AI)", created: "2h ago" },
  { id: "GRS-1033", subject: "How do I change my address?", customer: "Sandeep T.", channel: "Voice", category: "Account", priority: "Low", status: "Resolved", agent: "Aria (AI)", created: "3h ago" },
  { id: "GRS-1030", subject: "Subscription cancellation", customer: "Meera J.", channel: "Voice", category: "Billing", priority: "Medium", status: "Resolved", agent: "Aria (AI)", created: "5h ago" },
  { id: "GRS-1028", subject: "Damaged product received", customer: "Karan D.", channel: "Voice", category: "Delivery", priority: "High", status: "In Progress", agent: "Sneha R.", created: "6h ago" },
  { id: "GRS-1024", subject: "Coupon code not applied", customer: "Divya N.", channel: "Chat", category: "Billing", priority: "Low", status: "Closed", agent: "Aria (AI)", created: "1d ago" },
]

/** Documents indexed in the RAG knowledge base (manager view). */
export const KB_DOCUMENTS: {
  name: string
  size: string
  chunks: string
  age: string
  status: "Indexed" | "Processing"
}[] = [
  { name: "Refund & Returns Policy.pdf", size: "1.2 MB", chunks: "142 chunks", age: "2d ago", status: "Indexed" },
  { name: "Billing FAQ.docx", size: "380 KB", chunks: "64 chunks", age: "2d ago", status: "Indexed" },
  { name: "Delivery SLA Handbook.pdf", size: "2.6 MB", chunks: "310 chunks", age: "1w ago", status: "Indexed" },
  { name: "Product Catalogue 2025.csv", size: "5.1 MB", chunks: "980 chunks", age: "just now", status: "Processing" },
  { name: "Escalation Matrix.pdf", size: "220 KB", chunks: "28 chunks", age: "3w ago", status: "Indexed" },
  { name: "Privacy & Data Policy.pdf", size: "640 KB", chunks: "96 chunks", age: "1mo ago", status: "Indexed" },
]

/** RAG retrieval settings shown in the side panel. */
export const KB_SETTINGS = {
  chunkSize: 512, // tokens (slider 128–1024)
  chunkSizeMin: 128,
  chunkSizeMax: 1024,
  topK: 4, // results (slider 1–10)
  topKMin: 1,
  topKMax: 10,
  embeddingModel: "text-embed-3-large",
}

/** Example "Test retrieval" top match returned for the sample query. */
export const KB_TEST_MATCH = {
  score: "0.91",
  source: "Billing FAQ.docx",
  answer: "Refunds are processed within 5–7 business days.",
}

/** Sandbox config shown on the manager Test Agent page (read-only demo). */
export const TEST_AGENT_CONFIG = {
  voice: "Aria",
  model: "sesame-r1",
  language: "EN",
  languageMode: "auto",
}

/** Agent Studio configuration (Admin). PLACEHOLDER — would be persisted via a
 *  config service / DB in production (see lib/admin-actions.ts). */
export const AGENT_STUDIO_CONFIG = {
  voices: [
    { id: "aria", name: "Aria", descriptor: "Warm · Female · EN-IN" },
    { id: "kabir", name: "Kabir", descriptor: "Calm · Male · EN-IN" },
    { id: "maya", name: "Maya", descriptor: "Bright · Female · EN" },
  ],
  selectedVoice: "aria",
  persona:
    "You are Aria, a calm, empathetic grievance officer for Acme Retail. Resolve issues from the knowledge base and create a ticket for every grievance.",
  warmth: 70,
  formality: 45,
  guardrails: [
    { id: "escalate-sentiment", label: "Escalate to human on negative sentiment", enabled: true },
    { id: "protect-data", label: "Never share other customers' data", enabled: true },
    { id: "auto-ticket", label: "Auto-create ticket for every call", enabled: true },
    { id: "auto-refund", label: "Allow refunds up to ₹2,000 autonomously", enabled: false },
  ],
  linkedKnowledge: ["Refund & Returns Policy", "Billing FAQ", "Delivery SLA Handbook", "Escalation Matrix"],
  greeting: {
    speaker: "Aria",
    text: "Hi! Thanks for contacting Acme Retail. I'm Aria — how can I help you today?",
    languages: ["EN-IN", "HI", "KN"],
    firstTokenMs: 210,
  },
}

/** Currently "signed in" demo platform admin. */
export const CURRENT_ADMIN = {
  name: "Admin Root",
  firstName: "Admin",
  role: "Platform Admin",
  org: "GRS",
  initials: "AR",
}

/** Stat cards on the Admin Overview dashboard. */
export const ADMIN_KPIS: {
  label: string
  value: string
  delta?: string
  icon: "phone" | "clock" | "building" | "bot" | "zap" | "activity"
}[] = [
  { label: "Total calls", value: "24.5k", delta: "+22%", icon: "phone" },
  { label: "Total talk hours", value: "1,092 h", delta: "+15%", icon: "clock" },
  { label: "Active orgs", value: "4", delta: "+1", icon: "building" },
  { label: "Active agents", value: "8", icon: "bot" },
  { label: "AI deflection", value: "71%", delta: "+6%", icon: "zap" },
  { label: "Uptime (30d)", value: "99.98%", icon: "activity" },
]

/** "Platform call volume" area chart — one point per weekday. */
export const PLATFORM_CALL_VOLUME: { day: string; calls: number; resolved: number }[] = [
  { day: "Mon", calls: 2800, resolved: 2400 },
  { day: "Tue", calls: 3400, resolved: 3000 },
  { day: "Wed", calls: 3200, resolved: 2900 },
  { day: "Thu", calls: 4200, resolved: 3900 },
  { day: "Fri", calls: 5200, resolved: 4900 },
  { day: "Sat", calls: 4600, resolved: 4300 },
  { day: "Sun", calls: 4000, resolved: 3700 },
]

/** "System health" panel: uptime ring + latency metrics. */
export const SYSTEM_HEALTH = {
  uptime: 99.98, // percent
  metrics: [
    { label: "STT latency", value: "180ms", status: "good" as const },
    { label: "TTS latency", value: "240ms", status: "good" as const },
    { label: "RAG p95", value: "420ms", status: "warn" as const },
  ],
}

/** Ticket the agent auto-logs during the call. */
export const AUTO_LOGGED_TICKET = {
  status: "In Progress" as const,
  fields: [
    { label: "Ticket", value: "GRS-1042" },
    { label: "Category", value: "Billing" },
    { label: "Issue", value: "Duplicate charge" },
    { label: "Order", value: "#48213" },
    { label: "Priority", value: "Medium" },
    { label: "Refund", value: "₹1,299" },
  ],
}
