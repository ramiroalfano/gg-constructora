import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import Link from "next/link"

export function Hero() {
  return (
    <section id="inicio" className="relative min-h-screen flex items-center justify-center text-white pt-20">
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: "url(/images/hero-warehouse.jpeg)",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/50 z-0" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 text-balance">
            Somos lo que hacemos para transformar lo que somos
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-primary-foreground/90 text-pretty">
            ofrecemos soluciones para la ingeniería. nos avalan mas de 15 años de experiencia
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="#especialidades">
              <Button size="lg" className="group bg-cyan-500 hover:bg-cyan-600 text-black">
                Conocer nuestras especialidades
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </a>
            <Link href="https://wa.me/5491234567890" target="_blank" rel="noopener noreferrer">
              <Button
                size="lg"
                variant="outline"
                className="border-cyan-500 text-white hover:bg-cyan-500 hover:text-black bg-transparent"
              >
                Contactar
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
