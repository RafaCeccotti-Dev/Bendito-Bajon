import { siteConfig } from "../data/config"

export function WhatsAppFloat() {
  const href = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
    `Hola ${siteConfig.brand}! Quiero hacer un pedido 🍔`,
  )}`

  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label="Escribinos por WhatsApp"
      className="fixed bottom-4 right-4 z-50 inline-flex h-[5.5rem] w-[5.5rem] items-center justify-center rounded-full bg-gradient-to-br from-white/90 to-[#d9f8e4] shadow-[0_12px_30px_rgba(30,90,50,0.35)] ring-4 ring-[#25D366]/80 transition hover:scale-110 hover:ring-[#1ebe57] focus:outline-none focus:ring-4 focus:ring-[#25D366] sm:bottom-6 sm:right-6 sm:h-[6.25rem] sm:w-[6.25rem] animate-floaty"
    >
      <img
        src={siteConfig.mascots.whatsapp}
        alt=""
        className="h-[92%] w-[92%] select-none object-contain drop-shadow-sm"
      />
    </a>
  )
}
