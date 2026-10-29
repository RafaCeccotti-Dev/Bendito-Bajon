const PHRASES = [
  "SMASH BURGERS",
  "#MOMENTOBAJON",
  "CHEDDAR QUE GOTA",
  "CERES LO PIDE",
  "BENDITO BAJÓN",
  "PAPAS Y POSTRES",
]

export function MarqueeStrip() {
  const line = [...PHRASES, ...PHRASES, ...PHRASES]

  return (
    <div className="relative z-30 -mt-2 mb-2 -rotate-2 overflow-hidden bg-blood py-3 shadow-[0_18px_40px_-28px_rgba(122,31,31,0.9)] sm:-mt-4 sm:py-3.5">
      <div className="marquee-track flex w-max gap-10 whitespace-nowrap px-4 font-display text-sm font-bold uppercase tracking-[0.18em] text-white/95 sm:text-base">
        {line.map((phrase, i) => (
          <span key={`${phrase}-${i}`} className="inline-flex items-center gap-10">
            {phrase}
            <span className="inline-block h-2 w-2 rounded-full bg-halo" aria-hidden />
          </span>
        ))}
      </div>
    </div>
  )
}
