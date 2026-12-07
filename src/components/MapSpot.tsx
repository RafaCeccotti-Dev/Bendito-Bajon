import { siteConfig } from "../data/config"

export function MapSpot() {
  return (
    <section className="relative z-20 mx-auto max-w-5xl px-4 pb-2 pt-4 sm:px-6 sm:pb-4 sm:pt-6">
      <div className="mx-auto max-w-md text-center">
        <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-blood/65">
          Dónde estamos
        </p>
        <h2 className="mt-1 font-display text-2xl font-bold text-blood sm:text-3xl">
          {siteConfig.street}
        </h2>
        <p className="mt-1 text-sm font-semibold text-ink/55">
          {siteConfig.city}, {siteConfig.province} · {siteConfig.hoursLabel}
        </p>
      </div>

      <a
        href={siteConfig.mapsUrl}
        target="_blank"
        rel="noreferrer"
        aria-label={`Abrir mapa: ${siteConfig.address}`}
        className="group relative mx-auto mt-5 block aspect-square w-full max-w-md overflow-hidden rounded-[1.6rem] border border-white/70 bg-white/70 shadow-[0_22px_48px_-28px_rgba(42,21,21,0.45)] ring-1 ring-blood/5 transition hover:-translate-y-0.5 hover:shadow-[0_28px_56px_-28px_rgba(42,21,21,0.5)] sm:rounded-[1.85rem]"
      >
        <iframe
          title={`Mapa ${siteConfig.brand}`}
          src={siteConfig.mapsEmbedUrl}
          className="pointer-events-none absolute inset-0 h-full w-full border-0 grayscale-[18%] contrast-[1.05] transition duration-500 group-hover:grayscale-0"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
        <span className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-blood/80 via-blood/35 to-transparent px-4 pb-4 pt-16 text-left">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/95 px-3.5 py-2 text-xs font-extrabold uppercase tracking-wide text-blood shadow-sm">
            Cómo llegar
            <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" aria-hidden>
              <path
                d="M7 17 17 7M10 7h7v7"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
        </span>
      </a>
    </section>
  )
}
