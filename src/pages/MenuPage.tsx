import { useEffect, useMemo, useRef, useState } from "react"
import { Link, useSearchParams } from "react-router-dom"
import { burgerSizes, formatMoney, sizeLabels, type Size } from "../data/config"
import { useCart, type Product } from "../lib/cart"
import { PhotoSoon } from "../components/PhotoSoon"

const categories = [
  { id: "burgers", label: "BURGER'S" },
  { id: "benditas", label: "BENDITAS" },
  { id: "bajoneras", label: "BAJONERAS" },
  { id: "papas", label: "PAPAS" },
  { id: "postres", label: "POSTRES" },
  { id: "bebidas", label: "BEBIDAS" },
  { id: "promos", label: "PROMOS" },
] as const

function ProductCard({ product }: { product: Product }) {
  const { addItem, unitPrice } = useCart()
  const isSized = Boolean(product.prices)
  const [size, setSize] = useState<Size>(isSized ? "D" : "U")
  const [added, setAdded] = useState(false)

  return (
    <article className="card-lift overflow-hidden rounded-[1.5rem] border border-white/70 bg-white/70 shadow-sm backdrop-blur sm:rounded-[1.75rem]">
      {product.image ? (
        <div className="aspect-square w-full overflow-hidden bg-ink/5">
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            className="h-full w-full object-cover object-center transition duration-500 hover:scale-105"
          />
        </div>
      ) : (
        <PhotoSoon />
      )}
      <div className="p-4 sm:p-5">
        <h3 className="font-display text-xl font-bold text-blood sm:text-2xl">
          {product.name}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-ink/70">{product.description}</p>

        {isSized ? (
          <div className="mt-4 grid grid-cols-4 gap-1.5 sm:gap-2">
            {burgerSizes.map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => setSize(option)}
                className={`rounded-2xl border px-1.5 py-2 text-center transition active:scale-[0.97] sm:px-2 ${
                  size === option
                    ? "border-blood bg-blood text-white shadow-sm"
                    : "border-blood/15 bg-cloud text-ink hover:border-blood/40"
                }`}
              >
                <div className="text-[11px] font-extrabold sm:text-xs">{option}</div>
                <div className="text-[10px] opacity-90 sm:text-[11px]">
                  {formatMoney(unitPrice(product, option))}
                </div>
              </button>
            ))}
          </div>
        ) : (
          <p className="mt-4 font-display text-2xl font-bold text-blood">
            {formatMoney(unitPrice(product, "U"))}
          </p>
        )}

        <button
          type="button"
          onClick={() => {
            addItem(product.id, isSized ? size : "U")
            setAdded(true)
            window.setTimeout(() => setAdded(false), 1200)
          }}
          className="btn-press mt-4 inline-flex h-11 w-full items-center justify-center rounded-full bg-blood text-sm font-extrabold text-white transition hover:bg-blood-hot"
        >
          {added
            ? "Agregado ✓"
            : isSized
              ? `Agregar ${sizeLabels[size]}`
              : "Agregar"}
        </button>
      </div>
    </article>
  )
}

export function MenuPage() {
  const { products, promos, count } = useCart()
  const [params] = useSearchParams()
  const initial = (params.get("cat") as (typeof categories)[number]["id"]) || "burgers"
  const [active, setActive] = useState<(typeof categories)[number]["id"]>(
    categories.some((c) => c.id === initial) ? initial : "burgers",
  )
  const tabsRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (categories.some((c) => c.id === initial)) setActive(initial)
  }, [initial])

  useEffect(() => {
    const root = tabsRef.current
    if (!root) return
    const btn = root.querySelector<HTMLButtonElement>(`[data-cat="${active}"]`)
    btn?.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" })
  }, [active])

  const list = useMemo(
    () => products.filter((item) => item.category === active),
    [active, products],
  )

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-10">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-blood/70 sm:text-xs">
            Pedido online
          </p>
          <h1 className="mt-2 font-display text-3xl font-bold text-blood sm:text-4xl">
            Menú
          </h1>
          <p className="mt-2 text-sm text-ink/70 sm:text-base">
            Burgers, papas, postres, bebidas y promos.
          </p>
        </div>
        <Link
          to="/carrito"
          className="btn-press inline-flex h-11 items-center rounded-full bg-halo px-5 text-sm font-extrabold text-ink shadow-sm"
        >
          Ver carrito{count > 0 ? ` (${count})` : ""}
        </Link>
      </div>

      <div className="sticky top-[3.35rem] z-30 -mx-4 mt-6 border-y border-white/40 bg-cloud/90 px-4 py-2.5 backdrop-blur-xl sm:top-[3.85rem] sm:-mx-0 sm:rounded-2xl sm:border sm:border-white/60 sm:px-2 sm:py-2">
        <div ref={tabsRef} className="flex gap-2 overflow-x-auto pb-0.5 scrollbar-none">
          {categories.map((category) => (
            <button
              key={category.id}
              type="button"
              data-cat={category.id}
              onClick={() => setActive(category.id)}
              className={`shrink-0 rounded-full px-3.5 py-2 text-xs font-extrabold transition active:scale-[0.97] sm:px-4 sm:text-sm ${
                active === category.id
                  ? "bg-blood text-white shadow-sm"
                  : "bg-white/75 text-blood hover:bg-white"
              }`}
            >
              {category.label}
            </button>
          ))}
        </div>
      </div>

      {active === "promos" ? (
        <div className="mt-6 grid gap-3.5 sm:mt-8 sm:gap-4 sm:grid-cols-2">
          {promos.map((promo) => (
            <article
              key={promo.id}
              className="card-lift overflow-hidden rounded-[1.5rem] border border-white/70 bg-white/70 shadow-sm backdrop-blur sm:rounded-3xl"
            >
              {promo.image ? (
                <div className="aspect-square w-full overflow-hidden bg-ink/5">
                  <img
                    src={promo.image}
                    alt={promo.title}
                    loading="lazy"
                    className="h-full w-full object-cover object-center"
                  />
                </div>
              ) : (
                <PhotoSoon />
              )}
              <div className="p-4 sm:p-5">
                <h3 className="font-display text-xl font-bold text-blood sm:text-2xl">
                  {promo.title}
                </h3>
                <p className="mt-2 text-sm text-ink/70">{promo.description}</p>
                {promo.price && promo.price > 0 ? (
                  <p className="mt-3 font-display text-2xl font-bold text-blood">
                    {formatMoney(promo.price)}
                  </p>
                ) : (
                  <p className="mt-3 text-sm font-bold text-blood/80">
                    Consultar al pedir
                  </p>
                )}
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="mt-6 grid gap-3.5 sm:mt-8 sm:gap-4 sm:grid-cols-2">
          {list.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
          {list.length === 0 ? (
            <p className="rounded-[1.5rem] border border-dashed border-blood/20 bg-white/50 px-5 py-10 text-center text-sm font-bold text-ink/55 sm:col-span-2">
              Pronto sumamos esta sección a la carta.
            </p>
          ) : null}
        </div>
      )}
    </div>
  )
}
