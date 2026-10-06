import { siteConfig } from "../data/config"

function Puff({ className }: { className?: string }) {
  return (
    <div className={`absolute ${className ?? ""}`} aria-hidden>
      <div className="relative h-20 w-40">
        <span className="absolute bottom-1 left-3 h-11 w-[4.5rem] rounded-full bg-white/70" />
        <span className="absolute bottom-0 left-10 h-16 w-24 rounded-full bg-white/85" />
        <span className="absolute bottom-2 right-2 h-10 w-[4.2rem] rounded-full bg-white/65" />
      </div>
    </div>
  )
}

export function SkyMascots() {
  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden"
      aria-hidden
    >
      <Puff className="left-[-2rem] top-16 animate-cloud-slide sm:left-8" />
      <Puff className="right-8 top-28 animate-cloud-slide [animation-delay:1.6s] [animation-duration:16s]" />
      <Puff className="bottom-16 left-[32%] hidden animate-cloud-slide sm:block [animation-delay:0.8s]" />

      <div className="absolute right-[-8%] top-[6%] hidden w-28 animate-fly-tilt sm:block sm:w-36 md:right-[-2%] md:w-44">
        <img
          src={siteConfig.mascots.bow}
          alt=""
          className="w-full select-none drop-shadow-md"
        />
      </div>

      <div className="absolute bottom-[8%] left-[-7%] hidden w-24 -scale-x-100 animate-glide opacity-80 sm:block sm:w-32">
        <img
          src={siteConfig.mascots.combo}
          alt=""
          className="w-full select-none drop-shadow-md"
        />
      </div>
    </div>
  )
}
