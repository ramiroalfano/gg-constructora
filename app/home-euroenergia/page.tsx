import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Sun, Battery, Leaf, TrendingDown } from "lucide-react"
import Image from "next/image"

export default function HomeEuroenergiaPage() {
  const features = [
    {
      icon: Sun,
      title: "Energía Solar",
      description: "Paneles fotovoltaicos de última generación europea",
    },
    {
      icon: Battery,
      title: "Almacenamiento",
      description: "Sistemas de baterías para energía 24/7",
    },
    {
      icon: Leaf,
      title: "Cero Emisiones",
      description: "Contribuye al cuidado del medio ambiente",
    },
    {
      icon: TrendingDown,
      title: "Ahorro Garantizado",
      description: "Reduce tu factura eléctrica hasta un 90%",
    },
  ]

  const benefits = [
    "Independencia energética",
    "Tecnología europea certificada",
    "Instalación profesional garantizada",
    "Mantenimiento y soporte técnico",
    "Financiamiento disponible",
    "Retorno de inversión en 3-5 años",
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
              <Image src="/images/logoeu.png" alt="Logo Euroenergia" width={360} height={120} className="object-contain" priority />
            </div>
            <p className="text-xl text-white mb-8 text-pretty">
              impulsados por el sol, movidos por el viento
            </p>
            <Button size="lg" className="bg-[#328251] hover:bg-[#27613f] text-black rounded-full">
              mas informacion 
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature) => {
              const Icon = feature.icon
              return (
                <Card key={feature.title} className="border-border">
                  <CardContent className="pt-6">
                    <Icon className="w-12 h-12 mb-4 text-green-400" />
                    <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                    <p className="text-muted-foreground text-sm">{feature.description}</p>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold mb-6">¿Por Qué Elegir Euroenergia?</h2>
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
                src="/images/sectors/residential-sector.png"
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
                Obtén una evaluación gratuita y descubre cuánto puedes ahorrar con energía solar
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
