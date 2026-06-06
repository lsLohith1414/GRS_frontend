import { Search, Bell } from "lucide-react"

export function WorkspaceTopbar({ section, title }: { section: string; title: string }) {
  return (
    <header className="flex items-center justify-between gap-4 border-b border-border px-8 py-4">
      <div>
        <p className="text-xs font-medium text-muted-foreground">{section}</p>
        <h1 className="text-xl font-bold text-foreground">{title}</h1>
      </div>
      <div className="flex items-center gap-3">
        <label className="flex w-72 items-center gap-2.5 rounded-lg border border-border bg-card px-3.5 py-2 shadow-sm focus-within:border-primary">
          <Search className="h-4 w-4 shrink-0 text-muted-foreground" aria-hidden="true" />
          <input
            type="search"
            placeholder="Search…"
            className="w-full bg-transparent text-sm text-foreground outline-none placeholder:text-muted-foreground"
          />
        </label>
        <button
          type="button"
          aria-label="Notifications"
          className="flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-card text-muted-foreground shadow-sm transition-colors hover:bg-muted hover:text-foreground"
        >
          <Bell className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>
    </header>
  )
}
