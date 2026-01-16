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

  const logoSrc =
    isHytterPage || isCabanasPage
      ? "/images/logohy2.png"
      : isEuroenergiaPage || isServiciosPage
        ? "/images/eelogo-clean.png"
        : "/images/2.png"
  const logoAlt =
    isHytterPage || isCabanasPage
      ? "Logo Hytter"
      : isEuroenergiaPage || isServiciosPage
        ? "Logo Euroenergia"
        : "Guadalupe Group Logo"

  // Color schemes for different pages
  const brandColor =
    isHytterPage || isCabanasPage
      ? "rgba(251,180,18,1)"
      : isEuroenergiaPage || isServiciosPage
        ? "rgba(134,239,172,1)"
        : "rgba(11,190,240,1)"

  const hoverColorClass =
    isHytterPage || isCabanasPage
      ? "hover:text-[rgba(251,180,18,1)]"
      : isEuroenergiaPage || isServiciosPage
        ? "hover:text-green-300"
        : "hover:text-cyan-400"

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
          href={
            isHytterPage || isCabanasPage
              ? "/home-hytter"
              : isEuroenergiaPage || isServiciosPage
                ? "/home-euroenergia"
                : "/"
          }
          className="flex items-center gap-3 pl-4 cursor-pointer hover:opacity-80 transition-opacity"
        >
          <Image src={logoSrc || "/placeholder.svg"} alt={logoAlt} width={50} height={50} className="object-contain" />
          <span className="font-bold text-base" style={{ color: brandColor }}>
            {isHytterPage || isCabanasPage ? "" : isEuroenergiaPage || isServiciosPage ? "" : "Guadalupe Group S.A"}
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          <Link href="/" className={`text-sm text-gray-300 ${hoverColorClass} transition-colors`}>
            Inicio
          </Link>

          <Link href="/#nosotros" className={`text-sm text-gray-300 ${hoverColorClass} transition-colors`}>
            Nosotros
          </Link>

          <DropdownMenu>
            <DropdownMenuTrigger
              className={`flex items-center gap-1 text-sm text-gray-300 ${hoverColorClass} transition-colors outline-none`}
            >
              Especialidades<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-chevron-down w-4 h-4"><path d="m6 9 6 6 6-6"></path></svg>
              
            </DropdownMenuTrigger>
            <DropdownMenuContent className="bg-black/95 backdrop-blur-sm border-black text-white">
              <DropdownMenuItem asChild>
                <Link href="/home-hytter" className="cursor-pointer hover:text-black transition-colors">
                  Hytter S.A.
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href="/cabanas" className="cursor-pointer hover:text-black transition-colors">
                  Cabañas
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href="/home-euroenergia" className="cursor-pointer hover:text-black transition-colors">
                  Euroenergia
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href="/servicios" className="cursor-pointer hover:text-black transition-colors">
                  Servicios
                </Link>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <Link href="#contacto" className={`text-sm text-gray-300 ${hoverColorClass} transition-colors`}>
            <br>
          </Link>
        </nav>

        <div className="pr-4">
          <Link
            href="https://wa.me/5491234567890?text=Hola,%20me%20gustaría%20obtener%20más%20información"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Button className={`hidden md:flex rounded-3xl ${buttonBg} ${buttonHover} text-black`} size="sm">
              Contactanos
            </Button>
          </Link>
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
              className={`text-sm text-gray-300 ${hoverColorClass} transition-colors`}
              onClick={() => setIsMenuOpen(false)}
            >
              Inicio
            </Link>

            <Link
              href="/#nosotros"
              className={`text-sm text-gray-300 ${hoverColorClass} transition-colors`}
              onClick={() => setIsMenuOpen(false)}
            >
              Nosotros
            </Link>

            <div className="flex flex-col gap-2 pl-2">
              <span className="text-sm text-gray-400 font-semibold">Nuestras Marcas:</span>
              <Link
                href="/home-hytter"
                className={`text-sm text-gray-300 ${hoverColorClass} transition-colors pl-2`}
                onClick={() => setIsMenuOpen(false)}
              >
                Hytter S.A.
              </Link>
              <Link
                href="/cabanas"
                className={`text-sm text-gray-300 ${hoverColorClass} transition-colors pl-2`}
                onClick={() => setIsMenuOpen(false)}
              >
                Cabañas
              </Link>
              <Link
                href="/home-euroenergia"
                className={`text-sm text-gray-300 ${hoverColorClass} transition-colors pl-2`}
                onClick={() => setIsMenuOpen(false)}
              >
                Euroenergia
              </Link>
              <Link
                href="/servicios"
                className={`text-sm text-gray-300 ${hoverColorClass} transition-colors pl-2`}
                onClick={() => setIsMenuOpen(false)}
              >
                Servicios
              </Link>
            </div>

            <Link
              href="#contacto"
              className={`text-sm text-gray-300 ${hoverColorClass} transition-colors`}
              onClick={() => setIsMenuOpen(false)}
            >
              Contacto
            </Link>
            <Link
              href="https://wa.me/5491234567890?text=Hola,%20me%20gustaría%20obtener%20más%20información"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button size="sm" className={`w-full ${buttonBg} ${buttonHover} text-black`}>
                Contactanos
              </Button>
            </Link>
          </div>
        </nav>
      )}
    </header>
  )
}

export default Header
