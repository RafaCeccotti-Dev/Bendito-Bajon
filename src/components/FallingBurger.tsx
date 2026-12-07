import { useCallback, useEffect, useState } from "react"

const LAYERS = [
  { id: "top", label: "Pan superior", delay: 0 },
  { id: "lettuce", label: "Lechuga", delay: 180 },
  { id: "tomato", label: "Tomate", delay: 320 },
  { id: "cheese", label: "Cheddar", delay: 460 },
  { id: "patty", label: "Medallón smash", delay: 620 },
  { id: "bottom", label: "Pan inferior", delay: 780 },
] as const

type Props = {
  photoSrc?: string
  photoAlt?: string
}

export function FallingBurger({
  photoSrc = "/menu/cheese-bacon.jpg",
  photoAlt = "Smash burger Bendito Bajón",
}: Props) {
  const [runId, setRunId] = useState(0)
  const [showPhoto, setShowPhoto] = useState(false)
  const [reduced, setReduced] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)")
    setReduced(mq.matches)
    if (mq.matches) setShowPhoto(true)
    const onChange = () => {
      setReduced(mq.matches)
      if (mq.matches) setShowPhoto(true)
    }
    mq.addEventListener("change", onChange)
    return () => mq.removeEventListener("change", onChange)
  }, [])

  useEffect(() => {
    if (reduced) return
    setShowPhoto(false)
    const t = window.setTimeout(() => setShowPhoto(true), 1680)
    return () => window.clearTimeout(t)
  }, [runId, reduced])

  const replay = useCallback(() => {
    if (reduced) return
    setShowPhoto(false)
    setRunId((n) => n + 1)
  }, [reduced])

  return (
    <div className="relative mx-auto w-[min(100%,16.5rem)] sm:w-[min(100%,20rem)] md:w-full">
      <div className="pointer-events-none absolute inset-x-6 bottom-3 h-8 rounded-[100%] bg-blood/15 blur-md sm:bottom-4 sm:h-10" />
      <div className="pointer-events-none absolute -right-4 -top-3 h-16 w-16 rounded-full bg-halo/35 blur-2xl sm:-right-6 sm:-top-4 sm:h-20 sm:w-20" />

      <div
        key={runId}
        className="relative mx-auto flex h-[17.5rem] w-full max-w-[16rem] items-end justify-center sm:h-[24rem] sm:max-w-[17rem]"
        aria-label="Hamburguesa Bendito cayendo"
      >
        {!showPhoto ? (
          <div className="burger-stack absolute inset-x-0 bottom-6 mx-auto h-[12.5rem] w-[11.5rem] sm:bottom-8 sm:h-[15.5rem] sm:w-[13.5rem]">
            {LAYERS.map((layer) => (
              <div
                key={layer.id}
                className={`burger-layer burger-layer--${layer.id}`}
                style={{ animationDelay: `${layer.delay}ms` }}
                aria-hidden
              />
            ))}
            <span className="burger-splash" aria-hidden />
          </div>
        ) : null}

        <img
          src={photoSrc}
          alt={photoAlt}
          className={`absolute inset-x-0 bottom-1 mx-auto w-[92%] rounded-[1.35rem] object-cover shadow-[0_24px_44px_-22px_rgba(42,21,21,0.55)] ring-4 ring-white/70 sm:bottom-2 sm:rounded-[1.6rem] ${
            showPhoto
              ? reduced
                ? "opacity-100"
                : "animate-burger-reveal"
              : "pointer-events-none opacity-0"
          }`}
        />
      </div>

      <button
        type="button"
        onClick={replay}
        disabled={reduced}
        className="btn-press absolute bottom-[4.25rem] right-0 z-10 grid h-10 w-10 place-items-center rounded-full bg-blood text-white shadow-[0_12px_24px_-12px_rgba(122,31,31,0.85)] transition hover:bg-blood-hot disabled:cursor-not-allowed disabled:opacity-40 sm:bottom-[6.5rem] sm:right-2 sm:h-11 sm:w-11"
        aria-label="Armala de nuevo"
        title="Armala de nuevo"
      >
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden>
          <path
            d="M4.5 12a7.5 7.5 0 0 1 12.9-5.2L19 5v5h-5l2.1-2.1A5.5 5.5 0 1 0 17.5 14"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>
    </div>
  )
}
