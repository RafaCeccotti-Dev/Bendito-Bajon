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
      className="fixed bottom-[max(0.85rem,env(safe-area-inset-bottom))] right-[max(0.85rem,env(safe-area-inset-right))] z-50 inline-flex h-[4.65rem] w-[4.65rem] items-center justify-center rounded-full bg-gradient-to-br from-white/95 to-[#d9f8e4] shadow-[0_12px_28px_rgba(30,90,50,0.32)] ring-[3px] ring-[#25D366]/75 transition hover:scale-105 hover:ring-[#1ebe57] focus:outline-none focus-visible:ring-4 focus-visible:ring-[#25D366] active:scale-95 sm:bottom-[max(1.35rem,env(safe-area-inset-bottom))] sm:right-[max(1.35rem,env(safe-area-inset-right))] sm:h-[6rem] sm:w-[6rem] sm:ring-4 animate-floaty"
    >
      <img
        src={siteConfig.mascots.whatsapp}
        alt=""
        className="h-[92%] w-[92%] select-none object-contain drop-shadow-sm"
      />
    </a>
  )
}
