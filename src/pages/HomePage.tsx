import { Link } from "react-router-dom"
import { formatMoney, siteConfig } from "../data/config"
import { useCart } from "../lib/cart"
import { FallingBurger } from "../components/FallingBurger"
import { InstagramIcon } from "../components/InstagramIcon"
import { MarqueeStrip } from "../components/MarqueeStrip"
import { PhotoSoon } from "../components/PhotoSoon"
import { Reveal } from "../components/Reveal"
import { SkyMascots } from "../components/SkyMascots"

export function HomePage() {
  const { promos, products } = useCart()
  const featured = products.filter((p) => p.image).slice(0, 6)
  const heroBurger =
    products.find((p) => p.image?.includes("cheese-bacon"))?.image ??
    products.find((p) => p.image)?.image ??
    "/menu/cheese-bacon.jpg"

  return (
    <div>
      <section className="relative min-h-[min(92dvh,52rem)] overflow-hidden sm:min-h-[88vh]">
        <SkyMascots />
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -left-16 top-20 h-28 w-48 rounded-full cloud animate-floaty sm:top-24 sm:h-32 sm:w-52" />
          <div className="absolute right-6 top-36 h-16 w-28 rounded-full cloud animate-floaty [animation-delay:1s] sm:right-10 sm:top-40 sm:h-20 sm:w-36" />
          <div className="absolute bottom-24 left-1/3 hidden h-24 w-44 rounded-full cloud animate-floaty [animation-delay:0.4s] sm:block" />
        </div>

        <div className="relative mx-auto grid max-w-5xl items-center gap-3 px-4 pb-10 pt-6 sm:gap-4 sm:px-6 sm:pb-14 sm:pt-10 md:grid-cols-[1.05fr_minmax(16rem,22rem)] md:gap-6 md:pb-16 md:pt-12">
          <div className="max-w-2xl animate-hero-pop">
            <p className="font-display text-[11px] font-semibold uppercase tracking-[0.22em] text-blood/75 sm:text-sm">
              {siteConfig.city} · smash burgers
            </p>
            <h1 className="mt-2 font-display text-[2.85rem] font-bold leading-[0.92] tracking-tight text-blood sm:mt-3 sm:text-7xl">
              {siteConfig.brand}
            </h1>
            <p className="mt-2 font-display text-xl leading-tight text-blood-hot sm:text-3xl">
              Dos panes. <span className="whitespace-nowrap">Un bajón.</span>
            </p>
            <p className="mt-1 font-display text-lg text-blood-hot/80 sm:text-2xl">
              {siteConfig.tagline}
            </p>
            <p className="mt-4 max-w-xl text-[0.95rem] leading-relaxed text-ink/75 sm:mt-5 sm:text-lg">
              Smash, cheddar derretido, papas, postres y promos. Pedí online y
              confirmamos por WhatsApp.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3 sm:mt-8">
              <Link
                to="/menu"
                className="btn-press inline-flex h-12 items-center rounded-full bg-blood px-6 text-base font-extrabold text-white shadow-[0_14px_30px_-14px_rgba(122,31,31,0.85)] transition hover:bg-blood-hot"
              >
                Hacé tu pedido
              </Link>
              <a
                href={siteConfig.instagramUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="Abrir Instagram"
                className="btn-press inline-flex h-12 w-12 items-center justify-center rounded-full border-2 border-blood/25 bg-white/60 text-blood backdrop-blur transition hover:border-blood"
              >
                <InstagramIcon className="h-5 w-5" />
              </a>
            </div>

            <div className="mt-7 hidden items-end gap-3 md:flex">
              <img
                src={siteConfig.mascots.sit}
                alt=""
                aria-hidden
                className="h-20 w-auto select-none drop-shadow-lg animate-bob"
              />
              <p className="mb-2 max-w-[14rem] text-xs font-bold uppercase tracking-wide text-blood/50">
                Tocá el replay para armarla de nuevo
              </p>
            </div>
          </div>

          <div className="relative animate-hero-pop [animation-delay:120ms]">
            <FallingBurger photoSrc={heroBurger} />
          </div>
        </div>
      </section>

      <MarqueeStrip />

      {featured.length > 0 ? (
        <section className="relative z-20 mx-auto max-w-5xl px-4 py-9 sm:px-6 sm:py-10">
          <Reveal>
            <div className="flex items-end justify-between gap-3">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-blood/70 sm:text-xs">
                  Destacadas
                </p>
                <h2 className="mt-1 font-display text-[1.75rem] font-bold text-blood sm:text-3xl">
                  Las burgers
                </h2>
              </div>
              <Link
                to="/menu"
                className="shrink-0 text-sm font-extrabold text-blood transition hover:text-blood-hot"
              >
                Ver menú →
              </Link>
            </div>
          </Reveal>
          <div className="mt-5 grid grid-cols-2 gap-2.5 sm:mt-6 sm:gap-4 sm:grid-cols-3">
            {featured.map((product, i) => (
              <Reveal key={product.id} delayMs={i * 70}>
                <Link
                  to={`/menu?cat=${product.category}`}
                  className="group card-lift block overflow-hidden rounded-[1.35rem] border border-white/70 bg-white/70 shadow-sm backdrop-blur sm:rounded-[1.5rem]"
                >
                  <div className="aspect-square overflow-hidden bg-ink/5">
                    <img
                      src={product.image}
                      alt={product.name}
                      loading="lazy"
                      className="h-full w-full object-cover object-center transition duration-500 group-hover:scale-110"
                    />
                  </div>
                  <div className="p-2.5 sm:p-4">
                    <p className="font-display text-base font-bold leading-tight text-blood sm:text-xl">
                      {product.name}
                    </p>
                    <p className="mt-0.5 text-[11px] font-bold text-blood/60 sm:text-xs">
                      desde {formatMoney(product.prices?.S ?? product.fixedPrice ?? 0)}
                    </p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </section>
      ) : null}

      {promos.length > 0 ? (
        <section className="relative z-20 mx-auto max-w-5xl px-4 py-9 sm:px-6 sm:py-10">
          <Reveal>
            <div className="flex items-end justify-between gap-3">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-blood/70 sm:text-xs">
                  Ahora
                </p>
                <h2 className="mt-1 font-display text-[1.75rem] font-bold text-blood sm:text-3xl">
                  Promos
                </h2>
              </div>
              <Link
                to="/menu?cat=promos"
                className="shrink-0 text-sm font-extrabold text-blood transition hover:text-blood-hot"
              >
                Ver menú →
              </Link>
            </div>
          </Reveal>
          <div className="mt-5 grid gap-3.5 sm:mt-6 sm:gap-4 sm:grid-cols-2">
            {promos.slice(0, 4).map((promo, i) => (
              <Reveal key={promo.id} delayMs={i * 90}>
                <article className="card-lift overflow-hidden rounded-[1.5rem] border border-white/70 bg-white/70 shadow-sm backdrop-blur sm:rounded-[1.75rem]">
                  {promo.image ? (
                    <div className="aspect-[5/4] w-full overflow-hidden bg-ink/5 sm:aspect-[4/3]">
                      <img
                        src={promo.image}
                        alt={promo.title}
                        loading="lazy"
                        className="h-full w-full object-cover object-center transition duration-500 hover:scale-105"
                      />
                    </div>
                  ) : (
                    <PhotoSoon className="aspect-[4/3]" />
                  )}
                  <div className="p-4 sm:p-5">
                    <h3 className="font-display text-xl font-bold text-blood sm:text-2xl">
                      {promo.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink/70">
                      {promo.description}
                    </p>
                    {promo.price && promo.price > 0 ? (
                      <p className="mt-3 font-extrabold text-blood">
                        {formatMoney(promo.price)}
                      </p>
                    ) : null}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </section>
      ) : null}

      <section className="relative z-20 mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-10">
        <Reveal>
          <div className="flex flex-col items-start justify-between gap-4 rounded-[1.75rem] border border-white/70 bg-white/65 px-5 py-6 shadow-sm backdrop-blur sm:flex-row sm:items-center sm:rounded-[2rem] sm:px-8 sm:py-7">
            <div>
              <h2 className="font-display text-[1.75rem] font-bold text-blood sm:text-3xl">
                El menú Bendito
              </h2>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-ink/70 sm:text-base">
                Burgers, papas, postres y bebidas. Elegí, sumá al carrito y
                cerramos por WhatsApp.
              </p>
            </div>
            <Link
              to="/menu"
              className="btn-press inline-flex h-11 shrink-0 items-center rounded-full bg-halo px-5 text-sm font-extrabold text-ink shadow-sm"
            >
              Ver carta completa
            </Link>
          </div>
        </Reveal>
      </section>
    </div>
  )
}
