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
    <div className="relative z-30 -mt-1 mb-1 -rotate-2 overflow-hidden bg-blood py-2.5 shadow-[0_18px_40px_-28px_rgba(122,31,31,0.9)] sm:-mt-4 sm:mb-2 sm:py-3.5">
      <div className="marquee-track flex w-max gap-8 whitespace-nowrap px-4 font-display text-xs font-bold uppercase tracking-[0.18em] text-white/95 sm:gap-10 sm:text-base">
        {line.map((phrase, i) => (
          <span key={`${phrase}-${i}`} className="inline-flex items-center gap-8 sm:gap-10">
            {phrase}
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-halo sm:h-2 sm:w-2" aria-hidden />
          </span>
        ))}
      </div>
    </div>
  )
}
