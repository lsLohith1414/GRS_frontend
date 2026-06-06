"use client"

const WAVE_BARS = [14, 22, 32, 24, 16, 28, 20, 12, 26, 18]

export function LiveCallCard() {
  return (
    <div className="w-full max-w-md rounded-3xl border border-border/60 bg-card p-6 shadow-xl shadow-foreground/5">
      <span className="inline-flex items-center gap-2 rounded-full bg-secondary px-3 py-1 text-xs font-semibold text-secondary-foreground">
        <span className="h-1.5 w-1.5 rounded-full bg-primary" aria-hidden="true" />
        Live call
      </span>

      <div className="mt-8 flex flex-col items-center">
        <div
          className="h-32 w-32 rounded-full bg-[radial-gradient(circle_at_35%_30%,oklch(0.62_0.16_265),oklch(0.56_0.13_162))] shadow-lg"
          aria-hidden="true"
        />

        <div className="mt-6 flex h-9 items-end gap-1" aria-hidden="true">
          {WAVE_BARS.map((height, i) => (
            <span
              key={i}
              className="w-1 rounded-full bg-primary"
              style={{
                height: `${height}px`,
                animation: `grs-wave 1s ease-in-out ${i * 0.08}s infinite alternate`,
              }}
            />
          ))}
        </div>

        <p className="mt-3 text-sm text-muted-foreground">Aria is speaking…</p>
      </div>

      <div className="mt-6 rounded-2xl bg-muted px-4 py-3 text-sm leading-relaxed text-foreground">
        {"I've raised a refund of ₹1,299 and logged ticket GRS-1042. You'll get an email shortly."}
      </div>

      <div className="mt-4 flex justify-end">
        <button
          type="button"
          className="rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-colors hover:opacity-90"
        >
          Perfect, thank you!
        </button>
      </div>

      <style jsx>{`
        @keyframes grs-wave {
          from {
            transform: scaleY(0.4);
          }
          to {
            transform: scaleY(1);
          }
        }
      `}</style>
    </div>
  )
}
