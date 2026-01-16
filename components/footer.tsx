import { Facebook, Instagram } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

interface FooterProps {
  variant?: "guadalupe" | "hytter" | "euroenergia"
}

export function Footer({ variant = "guadalupe" }: FooterProps) {
  const socialLinks = {
    guadalupe: {
      facebook: "https://www.facebook.com/profile.php?id=61585206953177",
      instagram: "https://www.instagram.com/gg_construccionessa/",
    },
    hytter: {
      facebook: "https://www.facebook.com/hyttersass/",
      instagram: "https://www.instagram.com/hytterconstrucciones/",
    },
    euroenergia: {
      facebook: "https://www.facebook.com/profile.php?id=61585953164332",
      instagram: "https://www.instagram.com/euroenergia1/",
    },
  }

  const currentLinks = socialLinks[variant]

  return (
    <footer className="text-primary-foreground py-12 bg-[rgba(1,1,1,1)]">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex gap-2 mb-4 items-center font-normal">
              <img src="/images/footer-logo.png" alt="Guadalupe Group Logo" className="w-10 h-10 object-contain" />
              <span className="font-bold text-[rgba(1,178,211,1)] leading-7 text-base">{"Guadalupe Group S.A."}</span>
            </div>
            <p className="text-sm text-primary-foreground/80">Soluciones Constructivas.</p>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Empresa</h4>
            <ul className="space-y-2 text-sm text-primary-foreground/80">
              <li>
                <a href="/#nosotros" className="hover:text-primary-foreground transition-colors">
                  Nosotros
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Servicios</h4>
            <ul className="space-y-2 text-sm text-primary-foreground/80">
              <li>
                <Link
                  href="/home-hytter"
                  className="hover:text-primary-foreground transition-colors flex items-center gap-2"
                >
                  <Image src="/images/logohy.png" alt="Hytter Logo" width={24} height={24} className="object-contain" />
                  Hytter
                </Link>
              </li>
              <li>
                <Link
                  href="/home-euroenergia"
                  className="hover:text-primary-foreground transition-colors flex items-center gap-2"
                >
                  <Image
                    src="/images/logoeu2.png"
                    alt="Euroenergia Logo"
                    width={24}
                    height={24}
                    className="object-contain"
                  />
                  Euroenergia
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Síguenos</h4>
            <div className="flex gap-4">
              {currentLinks.facebook && (
                <a
                  href={currentLinks.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-primary-foreground/10 hover:bg-primary-foreground/20 flex items-center justify-center transition-colors"
                >
                  <Facebook className="w-5 h-5" />
                </a>
              )}
              {currentLinks.instagram && (
                <a
                  href={currentLinks.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-primary-foreground/10 hover:bg-primary-foreground/20 flex items-center justify-center transition-colors"
                >
                  <Instagram className="w-5 h-5" />
                </a>
              )}
            </div>
          </div>
        </div>

        <div className="border-t border-primary-foreground/10 pt-8 text-center text-sm text-primary-foreground/60">
          <p>© Guadalupe Group. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  )
}
