"use client"

import Image from "next/image"
import { usePathname } from "next/navigation"

export default function DynamicLogoBar() {
  const pathname = usePathname()

  const isHytter = pathname === "/home-hytter"
  const isEuro = pathname === "/home-euroenergia"

  const logoSrc = isHytter ? "/images/logohy2.png" : isEuro ? "/images/logoeu.png" : "/images/logo.png"
  const title = isHytter ? "Hytter" : isEuro ? "Euroenergia" : "Guadalupe Group"

  return (
    <div className="w-full bg-transparent py-2">
      <div className="container mx-auto px-4 flex items-center gap-3">
        <Image src={logoSrc} alt={title} width={48} height={48} className="object-contain" />
        <span className="font-semibold text-lg text-white">{title}</span>
      </div>
    </div>
  )
}
