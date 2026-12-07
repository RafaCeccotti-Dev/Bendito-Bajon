export const siteConfig = {
  brand: "Bendito Bajón",
  tagline: "#momentobajon",
  city: "Ceres",
  province: "Santa Fe",
  street: "3 de Febrero 318",
  address: "3 de Febrero 318, Ceres, Santa Fe",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=3+de+Febrero+318%2C+Ceres%2C+Santa+Fe",
  mapsEmbedUrl:
    "https://maps.google.com/maps?q=3+de+Febrero+318,+Ceres,+Santa+Fe&z=16&output=embed",
  hoursLabel: "21 a 23 hs",
  instagramUrl: "https://www.instagram.com/bendito.bajon_/",
  catalogUrl: "https://wa.me/c/5493491440753",
  whatsappNumber: import.meta.env.VITE_WHATSAPP_NUMBER ?? "5493491440753",
  shippingFee: Number(import.meta.env.VITE_SHIPPING_FEE ?? 1500),
  mascotSrc: "/brand/angel-hug.png",
  mascots: {
    hug: "/brand/angel-hug.png",
    sit: "/brand/angel-sit.png",
    bow: "/brand/angel-bow.png",
    combo: "/brand/angel-combo.png",
    nap: "/brand/angel-nap.png",
    whatsapp: "/brand/angel-whatsapp.png",
  },
  /** null = sin tope. Cuando el dueño fije cupo (ej. 10), va acá. */
  slotMaxPer: null as number | null,
  slotStartHour: 21,
  slotEndHour: 23,
  slotIntervalMin: 15,
}

export type Size = "S" | "D" | "T" | "C" | "U"

export const sizeLabels: Record<Size, string> = {
  S: "Simple",
  D: "Doble",
  T: "Triple",
  C: "Cuádruple",
  U: "Única",
}

export const burgerSizes: Size[] = ["S", "D", "T", "C"]

export function formatMoney(value: number) {
  return new Intl.NumberFormat("es-AR", {
    style: "currency",
    currency: "ARS",
    maximumFractionDigits: 0,
  }).format(value)
}
