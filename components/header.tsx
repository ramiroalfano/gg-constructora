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
  
  // Show Hytter logo on home-hytter page
  const isHytterPage = pathname === "/home-hytter"
  const logoSrc = isHytterPage ? "/images/logohy.png" : "/images/logo.png"
  const logoAlt = isHytterPage ? "Logo Hytter" : "ProBuild Logo"

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-black/95 backdrop-blur-sm border-b border-gray-800">
      <div className="container mx-auto py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3 pl-4 cursor-pointer hover:opacity-80 transition-opacity">
          <Image src={logoSrc} alt={logoAlt} width={50} height={50} className="object-contain" />
          <span className="font-bold text-xl text-[rgba(0,184,219,1)]">{isHytterPage ? "Home Hytter" : "Guadalupe Group S.A"}</span>
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          <Link href="/" className="text-sm text-gray-300 hover:text-cyan-400 transition-colors">
            Inicio
          </Link>

          <DropdownMenu>
            <DropdownMenuTrigger className="flex items-center gap-1 text-sm text-gray-300 hover:text-cyan-400 transition-colors outline-none">
              Nosotros
              <ChevronDown className="w-4 h-4" />
            </DropdownMenuTrigger>
            <DropdownMenuContent className="bg-black/95 backdrop-blur-sm border-black text-white">
              <DropdownMenuItem asChild>
                <Link href="/home-hytter" className="cursor-pointer">
                  Home Hytter
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href="/cabanas" className="cursor-pointer">
                  Cabañas
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href="/home-euroenergia" className="cursor-pointer">
                  Home Euroenergia
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href="/servicios" className="cursor-pointer">
                  Servicios
                </Link>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <Link href="#contacto" className="text-sm text-gray-300 hover:text-cyan-400 transition-colors">
            Contacto
          </Link>
        </nav>

        <div className="pr-4">
          <Button className="hidden md:flex rounded-3xl bg-cyan-500 hover:bg-cyan-600 text-black" size="sm">
            Cotizar Proyecto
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
              className="text-sm text-gray-300 hover:text-cyan-400 transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              Inicio
            </Link>

            <div className="flex flex-col gap-2 pl-2">
              <span className="text-sm text-gray-400 font-semibold">Nosotros:</span>
              <Link
                href="/home-hytter"
                className="text-sm text-gray-300 hover:text-cyan-400 transition-colors pl-2"
                onClick={() => setIsMenuOpen(false)}
              >
                Home Hytter
              </Link>
              <Link
                href="/cabanas"
                className="text-sm text-gray-300 hover:text-cyan-400 transition-colors pl-2"
                onClick={() => setIsMenuOpen(false)}
              >
                Cabañas
              </Link>
              <Link
                href="/home-euroenergia"
                className="text-sm text-gray-300 hover:text-cyan-400 transition-colors pl-2"
                onClick={() => setIsMenuOpen(false)}
              >
                Home Euroenergia
              </Link>
              <Link
                href="/servicios"
                className="text-sm text-gray-300 hover:text-cyan-400 transition-colors pl-2"
                onClick={() => setIsMenuOpen(false)}
              >
                Servicios
              </Link>
            </div>

            <Link
              href="#contacto"
              className="text-sm text-gray-300 hover:text-cyan-400 transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              Contacto
            </Link>
            <Button size="sm" className="w-full bg-cyan-500 hover:bg-cyan-600 text-black">
              Cotizar Proyecto
            </Button>
          </div>
        </nav>
      )}
    </header>
  )
}

export default Header
