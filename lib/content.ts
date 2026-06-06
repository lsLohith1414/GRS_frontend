// Static content for the marketing site. Could later come from a CMS.

import type { Feature, NavLink, Stat } from "@/lib/types"

export const NAV_LINKS: NavLink[] = [
  { label: "Product", href: "#product" },
  { label: "How it works", href: "#how-it-works" },
  { label: "Pricing", href: "#pricing" },
]

export const STATS: Stat[] = [
  { value: "71%", label: "auto-resolved" },
  { value: "2m 41s", label: "avg. resolution" },
  { value: "4.6/5", label: "CSAT" },
]

export const FEATURES: Feature[] = [
  {
    id: "voice-agent",
    title: "Voice-first AI agent",
    description: "Customers simply speak. Aria listens, understands intent, and replies naturally.",
    icon: "mic",
  },
  {
    id: "rag",
    title: "RAG knowledge base",
    description: "Ground every answer in your own policies & docs. Configure retrieval in minutes.",
    icon: "book",
  },
  {
    id: "auto-ticketing",
    title: "Auto-ticketing",
    description: "Every grievance is captured, categorised, prioritised and routed — no manual work.",
    icon: "ticket",
  },
]
