import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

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
          <h1 className="text-5xl md:text-7xl font-bold mb-6 text-balance">Construyendo el Futuro, Hoy</h1>
          <p className="text-xl md:text-2xl mb-8 text-primary-foreground/90 text-pretty">
            Empresa constructora líder con más de 25 años de experiencia en proyectos residenciales, comerciales e
            industriales de alta calidad.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="group bg-cyan-500 hover:bg-cyan-600 text-black">
              Ver Proyectos
              <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-cyan-500 text-white hover:bg-cyan-500 hover:text-black bg-transparent"
            >
              Contactar
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
