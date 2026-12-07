import { Link, NavLink, useLocation } from "react-router-dom"
import type { ReactNode } from "react"
import { siteConfig } from "../data/config"
import { useCart } from "../lib/cart"
import { InstagramIcon } from "./InstagramIcon"
import { MapSpot } from "./MapSpot"
import { WhatsAppFloat } from "./WhatsAppFloat"

export function Shell({ children }: { children: ReactNode }) {
  const { count } = useCart()
  const { pathname } = useLocation()
  const isHome = pathname === "/"

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `text-[11px] font-bold uppercase tracking-wide transition sm:text-sm ${
      isActive ? "text-blood" : "text-ink/65 hover:text-blood"
    }`

  return (
    <div className="sky-bg relative min-h-dvh overflow-x-hidden">
      <header className="sticky top-0 z-40 border-b border-white/50 bg-cloud/85 pt-[env(safe-area-inset-top)] backdrop-blur-xl">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-2 px-3 py-2.5 sm:gap-3 sm:px-6 sm:py-3">
          <Link to="/" className="flex min-w-0 items-center gap-2">
            <img
              src={siteConfig.mascots.hug}
              alt=""
              className="h-10 w-10 shrink-0 object-contain drop-shadow-sm sm:h-12 sm:w-12"
            />
            <span className="truncate font-display text-lg font-bold text-blood sm:text-2xl">
              {siteConfig.brand}
            </span>
          </Link>
          <nav className="flex shrink-0 items-center gap-2.5 sm:gap-6">
            <NavLink to="/" className={linkClass} end>
              Inicio
            </NavLink>
            <NavLink to="/menu" className={linkClass}>
              Menú
            </NavLink>
            <NavLink
              to="/carrito"
              className="btn-press relative inline-flex h-9 items-center rounded-full bg-blood px-3.5 text-[11px] font-extrabold text-white shadow-md transition hover:bg-blood-hot sm:h-10 sm:px-4 sm:text-sm"
            >
              Carrito
              {count > 0 ? (
                <span className="ml-1.5 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-halo px-1 text-[10px] text-ink sm:ml-2 sm:text-xs">
                  {count}
                </span>
              ) : null}
            </NavLink>
          </nav>
        </div>
      </header>

      <main className="relative z-20 pb-[calc(5.75rem+env(safe-area-inset-bottom))] sm:pb-[calc(6.5rem+env(safe-area-inset-bottom))]">
        {children}
      </main>

      <footer className="relative z-20 overflow-hidden border-t border-white/60 pb-[calc(1.25rem+env(safe-area-inset-bottom))] pt-8 text-center text-sm text-ink/60">
        <img
          src={siteConfig.mascots.nap}
          alt=""
          aria-hidden
          className="pointer-events-none absolute -left-6 bottom-0 hidden w-28 select-none opacity-90 drop-shadow-md sm:block md:w-36"
        />
        <img
          src={isHome ? siteConfig.mascots.sit : siteConfig.mascots.hug}
          alt="Mascota de Bendito Bajón"
          className="relative mx-auto h-24 w-auto object-contain drop-shadow-lg sm:h-28"
        />
        <p className="mt-3 font-display text-lg font-semibold text-blood">
          {siteConfig.brand}
        </p>
        <p className="mt-1 font-semibold text-blood-hot/80">{siteConfig.tagline}</p>
        <div className="mt-4 flex justify-center">
          <a
            href={siteConfig.instagramUrl}
            target="_blank"
            rel="noreferrer"
            aria-label="Instagram"
            className="btn-press inline-flex h-11 w-11 items-center justify-center rounded-full bg-blood text-white transition hover:bg-blood-hot"
          >
            <InstagramIcon className="h-5 w-5" />
          </a>
        </div>

        <MapSpot />
      </footer>

      <WhatsAppFloat />
    </div>
  )
}
