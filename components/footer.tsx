import { Facebook, Instagram, Linkedin, Twitter } from "lucide-react"
import Image from "next/image"

export function Footer() {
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
                <a href="#nosotros" className="hover:text-primary-foreground transition-colors">
                  Nosotros
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary-foreground transition-colors">
                  Equipo
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary-foreground transition-colors">
                  Certificaciones
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary-foreground transition-colors">
                  Carreras
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Nosotros</h4>
            <ul className="space-y-2 text-sm text-primary-foreground/80">
              <li>
                <a href="#realizados" className="hover:text-primary-foreground transition-colors flex items-center gap-2">
                  <Image src="/images/logohy.png" alt="Hytter Logo" width={24} height={24} className="object-contain" />
                  Hytter
                </a>
              </li>
              <li>
                <a href="#futuros" className="hover:text-primary-foreground transition-colors flex items-center gap-2">
                  <Image src="/images/logoeu2.png" alt="Euroenergia Logo" width={24} height={24} className="object-contain" />
                  Euroenergia
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary-foreground transition-colors">
                  Cabañas
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary-foreground transition-colors">
                  Servicios
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Síguenos</h4>
            <div className="flex gap-4">
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-primary-foreground/10 hover:bg-primary-foreground/20 flex items-center justify-center transition-colors"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-primary-foreground/10 hover:bg-primary-foreground/20 flex items-center justify-center transition-colors"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-primary-foreground/10 hover:bg-primary-foreground/20 flex items-center justify-center transition-colors"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-primary-foreground/10 hover:bg-primary-foreground/20 flex items-center justify-center transition-colors"
              >
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-primary-foreground/10 pt-8 text-center text-sm text-primary-foreground/60">
          <p>© 2025 ProBuild Constructora. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  )
}
