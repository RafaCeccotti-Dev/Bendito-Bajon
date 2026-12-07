import { useCallback, useEffect, useRef, useState } from "react"

type Props = {
  src?: string
  poster?: string
}

/** Hero video estilo Alfajor: burger real cayendo, con replay. */
export function FallingBurger({
  src = "/brand/burger-fall.mp4",
  poster = "/menu/clasica.jpg",
}: Props) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [runId, setRunId] = useState(0)
  const [reduced, setReduced] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)")
    setReduced(mq.matches)
    const onChange = () => setReduced(mq.matches)
    mq.addEventListener("change", onChange)
    return () => mq.removeEventListener("change", onChange)
  }, [])

  useEffect(() => {
    const el = videoRef.current
    if (!el) return
    el.currentTime = 0
    if (reduced) {
      el.pause()
      return
    }
    const p = el.play()
    if (p && typeof p.catch === "function") p.catch(() => {})
  }, [runId, reduced])

  const replay = useCallback(() => {
    if (reduced) return
    setRunId((n) => n + 1)
  }, [reduced])

  return (
    <div className="relative mx-auto w-[min(100%,18rem)] sm:w-[min(100%,20rem)] md:w-full">
      <div className="pointer-events-none absolute inset-x-6 bottom-4 h-10 rounded-[100%] bg-blood/15 blur-md" />
      <div className="pointer-events-none absolute -right-6 -top-4 h-20 w-20 rounded-full bg-halo/40 blur-2xl" />

      <div className="relative mx-auto flex h-[22rem] w-full max-w-[17rem] items-end justify-center sm:h-[24rem]">
        <video
          key={runId}
          ref={videoRef}
          className="absolute inset-x-0 bottom-2 mx-auto aspect-[9/16] h-[95%] w-auto max-w-full rounded-[1.6rem] bg-[#f2eee2] object-cover shadow-[0_28px_50px_-24px_rgba(42,21,21,0.55)] ring-4 ring-white/70"
          src={src}
          poster={poster}
          muted
          playsInline
          autoPlay={!reduced}
          preload="auto"
          aria-label="Hamburguesa Bendito cayendo"
        />
      </div>

      <button
        type="button"
        onClick={replay}
        disabled={reduced}
        className="absolute bottom-[5.5rem] right-1 z-10 grid h-11 w-11 place-items-center rounded-full bg-blood text-white shadow-[0_12px_24px_-12px_rgba(122,31,31,0.85)] transition hover:scale-105 hover:bg-blood-hot disabled:cursor-not-allowed disabled:opacity-40 sm:bottom-[6.5rem] sm:right-2"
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
