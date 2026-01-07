import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Sun, Wind } from "lucide-react"
import Image from "next/image"

export default function HomeEuroenergiaPage() {
  const services = [
    {
      icon: Sun,
      title: "Energía Fotovoltaica",
      description:
        "Diseñamos y ejecutamos sistemas de captación solar de vanguardia, desde soluciones de autoconsumo industrial hasta la implementación de infraestructuras para inyección a red.",
    },
    {
      icon: Wind,
      title: "Energía Eólica",
      description:
        "Desarrollamos y montamos artefactos de generación eólica adaptados a diversos regímenes de viento, asegurando la máxima durabilidad y rendimiento mecánico.",
    },
  ]

  const benefits = [
    "Reducción significativa en los costos de electricidad",
    "Sistemas diseñados para maximizar la producción energética",
    "Tecnología de alta calidad y componentes certificados",
    "Durabilidad y alto rendimiento garantizado",
    "Soluciones adaptadas a las necesidades de cada cliente",
    "Soporte técnico especializado",
  ]

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <section className="relative w-full overflow-hidden h-screen">
        {/* Full-screen banner that fills both width and height */}
        <div className="absolute inset-0 w-full h-full top-0 z-0">
          <Image
            src="/images/bannereu2.jpg"
            alt="Euroenergia Banner"
            fill
            priority
            className="object-cover w-full h-full"
          />
        </div>

        {/* Gradient Overlay (darker to improve contrast) */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/70 to-black/85 z-10" />

        {/* Content Container (centred, over the banner) */}
        <div className="relative z-20 h-screen flex items-center">
          <div className="max-w-4xl mx-auto text-center px-4">
            <Badge className="mb-4 bg-green-400 text-black">Energía Renovable</Badge>
            {/* Replace title text with logo image */}
            <div className="mb-6 flex justify-center">
              <Image
                src="/images/logoeu.png"
                alt="Logo Euroenergia"
                width={360}
                height={120}
                className="object-contain"
                priority
              />
            </div>
            <p className="text-xl text-white mb-8 text-pretty">Impulsados por el sol, movidos por el viento</p>
            <Button size="lg" className="bg-green-400 hover:bg-green-500 text-black rounded-full">
              Más Información
            </Button>
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Nuestros Servicios</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Soluciones energéticas renovables diseñadas para maximizar eficiencia y rendimiento
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {services.map((service) => {
              const Icon = service.icon
              return (
                <Card key={service.title} className="border-border hover:border-green-400 transition-colors">
                  <CardContent className="pt-6">
                    <Icon className="w-12 h-12 mb-4 text-green-400" />
                    <h3 className="text-2xl font-bold mb-3">{service.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{service.description}</p>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      <section className="py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold mb-6">Beneficios</h2>
              <p className="text-lg text-muted-foreground mb-8">
                La reducción significativa en los costos de electricidad, ya que nuestros sistemas están diseñados para
                maximizar la producción energética según las necesidades reales de cada cliente. Además, trabajamos con
                tecnología de alta calidad y componentes certificados, lo que garantiza durabilidad y alto rendimiento.
              </p>
              <ul className="space-y-4">
                {benefits.map((benefit) => (
                  <li key={benefit} className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-green-400 flex items-center justify-center flex-shrink-0 mt-1">
                      <svg className="w-4 h-4 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span className="text-lg">{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative h-96 rounded-lg overflow-hidden">
              <img
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/be601da691b22ffb6e57dd9cb30dd719-VJIhD79c0rSzfoXe94jO6D9PF4BysK.jpg"
                alt="Casa con paneles solares"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <Card className="bg-gradient-to-r from-green-500 to-emerald-500 border-0 text-black">
            <CardContent className="p-12 text-center">
              <h2 className="text-4xl font-bold mb-4">Empieza a Ahorrar Hoy</h2>
              <p className="text-lg mb-8 max-w-2xl mx-auto">
                Obtén una evaluación gratuita y descubre cuánto puedes ahorrar con energía renovable
              </p>
              <Button size="lg" variant="outline" className="bg-white text-black hover:bg-gray-100">
                Agendar Evaluación Gratuita
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>

      <Footer />
    </div>
  )
}
