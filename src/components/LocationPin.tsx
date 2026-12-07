import { siteConfig } from "../data/config"

type Props = {
  variant?: "pill" | "inline" | "card"
  className?: string
  showHours?: boolean
}

function PinIcon({ className = "h-3.5 w-3.5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden>
      <path
        d="M12 21s7-5.4 7-11a7 7 0 1 0-14 0c0 5.6 7 11 7 11Z"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <circle cx="12" cy="10" r="2.4" fill="currentColor" />
    </svg>
  )
}

export function LocationPin({
  variant = "pill",
  className = "",
  showHours = false,
}: Props) {
  if (variant === "inline") {
    return (
      <a
        href={siteConfig.mapsUrl}
        target="_blank"
        rel="noreferrer"
        className={`inline-flex items-center gap-1.5 text-sm font-bold text-blood/75 transition hover:text-blood ${className}`}
      >
        <PinIcon className="h-3.5 w-3.5 shrink-0 text-blood-hot" />
        <span>{siteConfig.street}</span>
        <span className="text-blood/40">·</span>
        <span className="font-semibold text-ink/55">
          {siteConfig.city}, {siteConfig.province}
        </span>
      </a>
    )
  }

  if (variant === "card") {
    return (
      <a
        href={siteConfig.mapsUrl}
        target="_blank"
        rel="noreferrer"
        className={`group flex items-start gap-3 rounded-[1.5rem] border border-white/70 bg-white/70 p-4 shadow-sm backdrop-blur transition hover:-translate-y-0.5 hover:border-blood/20 hover:shadow-md ${className}`}
      >
        <span className="mt-0.5 grid h-11 w-11 shrink-0 place-items-center rounded-full bg-blood text-white shadow-md transition group-hover:scale-105 group-hover:bg-blood-hot">
          <PinIcon className="h-5 w-5" />
        </span>
        <span className="min-w-0 text-left">
          <span className="block text-[11px] font-extrabold uppercase tracking-[0.18em] text-blood/55">
            Retiro en el local
          </span>
          <span className="mt-1 block font-display text-xl font-bold leading-tight text-blood">
            {siteConfig.street}
          </span>
          <span className="mt-0.5 block text-sm font-semibold text-ink/60">
            {siteConfig.city}, {siteConfig.province}
          </span>
          {showHours ? (
            <span className="mt-2 inline-flex rounded-full bg-halo/80 px-2.5 py-0.5 text-[11px] font-extrabold uppercase tracking-wide text-ink">
              {siteConfig.hoursLabel}
            </span>
          ) : null}
        </span>
      </a>
    )
  }

  return (
    <a
      href={siteConfig.mapsUrl}
      target="_blank"
      rel="noreferrer"
      className={`inline-flex max-w-full items-center gap-2 rounded-full border border-blood/15 bg-white/65 px-3.5 py-2 text-left shadow-sm backdrop-blur transition hover:border-blood/35 hover:bg-white/85 active:scale-[0.98] ${className}`}
    >
      <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-blood/10 text-blood">
        <PinIcon className="h-3.5 w-3.5" />
      </span>
      <span className="min-w-0 leading-tight">
        <span className="block truncate text-sm font-extrabold text-blood">
          {siteConfig.street}
        </span>
        <span className="block truncate text-[11px] font-bold uppercase tracking-wide text-ink/50">
          {siteConfig.city} · {siteConfig.province}
          {showHours ? ` · ${siteConfig.hoursLabel}` : ""}
        </span>
      </span>
    </a>
  )
}
