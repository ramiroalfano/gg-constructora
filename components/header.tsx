"use client"

import { useState } from "react"
import { usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Menu, X, ChevronDown } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const pathname = usePathname()

  const isHytterPage = pathname === "/home-hytter"
  const isEuroenergiaPage = pathname === "/home-euroenergia"
  const isCabanasPage = pathname === "/cabanas"
  const isServiciosPage = pathname === "/servicios"

<<<<<<< Updated upstream
  const logoSrc =
    isHytterPage || isCabanasPage
      ? "/images/logohy2.png"
      : isEuroenergiaPage || isServiciosPage
        ? "/images/logoeu2.png"
        : "/images/2.png"
  const logoAlt =
<<<<<<< HEAD
    isHytterPage || isCabanasPage ? "Logo Hytter" : isEuroenergiaPage ? "Logo Euroenergia" : "Guadalupe Group Logo"
=======
  const logoSrc = isHytterPage
    ? "/images/logohy2.png"
    : isEuroenergiaPage
      ? "/images/logoeu2.png"
      : "/images/logo-gg-2.png"
  const logoAlt = isHytterPage ? "Logo Hytter" : isEuroenergiaPage ? "Logo Euroenergia" : "Guadalupe Group Logo"
>>>>>>> Stashed changes
=======
    isHytterPage || isCabanasPage
      ? "Logo Hytter"
      : isEuroenergiaPage || isServiciosPage
        ? "Logo Euroenergia"
        : "Guadalupe Group Logo"
>>>>>>> 61592f90cf1e08fd40bd552bf390f78735899afe

  // Color schemes for different pages
  const brandColor =
    isHytterPage || isCabanasPage
      ? "rgba(251,180,18,1)"
      : isEuroenergiaPage || isServiciosPage
        ? "rgba(134,239,172,1)"
        : "rgba(11,190,240,1)"
  const hoverColor =
    isHytterPage || isCabanasPage
      ? "text-[rgba(251,180,18,1)]"
      : isEuroenergiaPage || isServiciosPage
        ? "text-green-300"
        : "text-cyan-400"
  const buttonBg =
    isHytterPage || isCabanasPage
      ? "bg-[rgba(251,180,18,1)]"
      : isEuroenergiaPage || isServiciosPage
        ? "bg-[#328251]"
        : "bg-cyan-500"
  const buttonHover =
    isHytterPage || isCabanasPage
      ? "hover:bg-[rgba(251,180,18,0.8)]"
      : isEuroenergiaPage || isServiciosPage
        ? "hover:bg-[#27613f]"
        : "hover:bg-cyan-600"

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-black/95 backdrop-blur-sm border-b border-gray-800">
      <div className="container mx-auto py-4 flex items-center justify-between">
        <Link
          href={isCabanasPage ? "/home-hytter" : isServiciosPage ? "/home-euroenergia" : "/"}
          className="flex items-center gap-3 pl-4 cursor-pointer hover:opacity-80 transition-opacity"
        >
          <Image src={logoSrc || "/placeholder.svg"} alt={logoAlt} width={50} height={50} className="object-contain" />
          <span className="font-bold text-base" style={{ color: brandColor }}>
            {isHytterPage || isCabanasPage ? "" : isEuroenergiaPage || isServiciosPage ? "" : "Guadalupe Group S.A"}
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          <Link href="/" className={`text-sm text-gray-300 hover:${hoverColor} transition-colors`}>
            Inicio
          </Link>

          <DropdownMenu>
            <DropdownMenuTrigger
              className={`flex items-center gap-1 text-sm text-gray-300 hover:${hoverColor} transition-colors outline-none`}
            >
              Nosotros
              <ChevronDown className="w-4 h-4" />
            </DropdownMenuTrigger>
            <DropdownMenuContent className="bg-black/95 backdrop-blur-sm border-black text-white">
              <DropdownMenuItem asChild>
                <Link href="/home-hytter" className="cursor-pointer">
                  Hytter
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href="/cabanas" className="cursor-pointer">
                  Cabañas
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href="/home-euroenergia" className="cursor-pointer">
                  Euroenergia
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href="/servicios" className="cursor-pointer">
                  Servicios
                </Link>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <Link href="#contacto" className={`text-sm text-gray-300 hover:${hoverColor} transition-colors`}>
            Contacto
          </Link>
        </nav>

        <div className="pr-4">
          <Button className={`hidden md:flex rounded-3xl ${buttonBg} ${buttonHover} text-black`} size="sm">
            Contactanos
          </Button>
        </div>

        {/* Mobile Menu Button */}
        <button className="md:hidden text-white pr-4" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {isMenuOpen && (
        <nav className="md:hidden border-t border-gray-800 bg-black">
          <div className="container mx-auto px-4 py-4 flex flex-col gap-4">
            <Link
              href="/"
              className={`text-sm text-gray-300 hover:${hoverColor} transition-colors`}
              onClick={() => setIsMenuOpen(false)}
            >
              Inicio
            </Link>

            <div className="flex flex-col gap-2 pl-2">
              <span className="text-sm text-gray-400 font-semibold">Nosotros:</span>
              <Link
                href="/home-hytter"
                className={`text-sm text-gray-300 hover:${hoverColor} transition-colors pl-2`}
                onClick={() => setIsMenuOpen(false)}
              >
                Home Hytter
              </Link>
              <Link
                href="/cabanas"
                className={`text-sm text-gray-300 hover:${hoverColor} transition-colors pl-2`}
                onClick={() => setIsMenuOpen(false)}
              >
                Cabañas
              </Link>
              <Link
                href="/home-euroenergia"
                className={`text-sm text-gray-300 hover:${hoverColor} transition-colors pl-2`}
                onClick={() => setIsMenuOpen(false)}
              >
                Home Euroenergia
              </Link>
              <Link
                href="/servicios"
                className={`text-sm text-gray-300 hover:${hoverColor} transition-colors pl-2`}
                onClick={() => setIsMenuOpen(false)}
              >
                Servicios
              </Link>
            </div>

            <Link
              href="#contacto"
              className={`text-sm text-gray-300 hover:${hoverColor} transition-colors`}
              onClick={() => setIsMenuOpen(false)}
            >
              Contacto
            </Link>
            <Button size="sm" className={`w-full ${buttonBg} ${buttonHover} text-black`}>
              Contactanos
            </Button>
          </div>
        </nav>
      )}
    </header>
  )
}

export default Header
