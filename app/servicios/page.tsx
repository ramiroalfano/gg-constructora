import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Sun, Wind, Cable, Wrench, ParkingCircle, CheckCircle, MessageCircle } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

export default function ServiciosPage() {
  const mainServices = [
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

  const detailedServices = [
    {
      icon: Sun,
      title: "Panelería Solar",
      description:
        "Creamos soluciones fotovoltaicas de alta calidad, diseñadas para ofrecer el máximo rendimiento energético y una larga vida útil. Seleccionamos e instalamos paneles de última generación que permiten una captación solar eficiente, adaptándose a proyectos de autoconsumo industrial, a infraestructuras destinadas a la inyección a red y a proyectos habitacionales.",
      image: "/images/sectors/paneles2.png",
    },
    {
      icon: Wind,
      title: "Molinos Eólicos",
      description:
        "Nuestra línea de molinos eólicos ofrece soluciones eficientes para la generación de energía renovable a partir del viento. Diseñamos e implementamos sistemas eólicos adaptados a las condiciones específicas de cada emplazamiento, tanto para proyectos de autoconsumo como para instalaciones de mayor escala orientadas a la inyección a red. Trabajamos con tecnología fiable y de alto rendimiento, garantizando una producción energética estable, segura y sostenible a largo plazo.",
      image: "/images/sectors/molino.jpg",
    },
    {
      icon: Cable,
      title: "Instalación a través de Sistema de Cableado",
      description:
        "Construimos la instalación a través de sistemas de cableado diseñados para garantizar una distribución eléctrica segura, eficiente y duradera. Planificamos y ejecutamos el tendido de cables conforme a normativas IRAM, ISO, UE, optimizando la distribución de energía desde los sistemas de generación hasta los puntos de consumo e inyección a red. Aseguramos una integración ordenada y eficaz que maximiza el rendimiento y la seguridad de cada instalación.",
      image: "/images/sectors/cable.jpeg",
    },
    {
      icon: Wrench,
      title: "Inspección y Mantenimiento de Obra",
      description:
        "Ofrecemos servicios de inspección y mantenimiento de obra orientados a garantizar el correcto funcionamiento, la seguridad y la durabilidad de cada instalación. Realizamos evaluaciones técnicas, detección preventiva de fallas y tareas de mantenimiento correctivo y preventivo, asegurando que las infraestructuras cumplan con los estándares de calidad, eficiencia y normativa vigente a lo largo del tiempo.",
      image: "/technician-inspecting-solar-panels-maintenance.jpg",
    },
    {
      icon: ParkingCircle,
      title: "Estacionamientos Autosustentables",
      description:
        "Desarrollamos estacionamientos sustentables que integran soluciones de energía renovable y eficiencia energética, combinando infraestructura funcional con un enfoque ambientalmente responsable. Incorporamos sistemas de panelería solar, puntos de carga para vehículos eléctricos y diseños optimizados que reducen el impacto ambiental, aportando valor a espacios comerciales, industriales y urbanos mediante una movilidad más limpia y sostenible.",
      image: "/solar-panel-parking-lot-electric-car-charging.jpg",
    },
  ]

  const benefits = [
    "Reducción significativa en los costos de electricidad",
    "Sistemas diseñados para maximizar la producción energética según las necesidades reales de cada cliente",
    "Tecnología de alta calidad y componentes certificados",
    "Durabilidad y alto rendimiento garantizados",
  ]

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="relative pt-32 pb-32 min-h-[600px] flex items-center">
        <Image
          src="/images/be601da691b22ffb6e57dd9cb30dd719.jpg"
          alt="Energías renovables"
          fill
          className="object-cover"
          priority
          style={{
            objectPosition: "center",
          }}
        />
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/70 z-0" />

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <Badge className="mb-4 bg-[#328251] text-white">Energías Renovables</Badge>
            <h1 className="text-5xl md:text-7xl font-bold mb-6 text-balance text-white">Servicios Euroenergia</h1>
            <p className="text-xl text-white/90 mb-8 text-pretty">
              Impulsados por el sol, movidos por el viento. Soluciones integrales en energía fotovoltaica y eólica para
              un mundo más sustentable.
            </p>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-8 text-center text-[#328251]">Beneficios de Nuestros Sistemas</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-[#328251] flex-shrink-0 mt-1" />
                  <p className="text-muted-foreground">{benefit}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Main Services Section */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <Badge className="mb-4 bg-[#328251] text-white">Servicios Principales</Badge>
            <h2 className="text-4xl font-bold mb-4">Energía Limpia y Sostenible</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Ofrecemos soluciones completas en energía renovable adaptadas a las necesidades de cada proyecto
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {mainServices.map((service) => {
              const Icon = service.icon
              return (
                <Card key={service.title} className="border-[#328251]/20 hover:border-[#328251]/50 transition-colors">
                  <CardContent className="pt-8 pb-8">
                    <div className="w-16 h-16 rounded-full bg-[#328251]/10 flex items-center justify-center mb-4">
                      <Icon className="w-8 h-8 text-[#328251]" />
                    </div>
                    <h3 className="text-2xl font-bold mb-3">{service.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{service.description}</p>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* Detailed Services Section */}
      <section className="py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <Badge className="mb-4 bg-[#328251] text-white">Servicios Especializados</Badge>
            <h2 className="text-4xl font-bold mb-4">Soluciones Integrales</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Desde la planificación hasta el mantenimiento, cubrimos cada aspecto de tu proyecto de energía renovable
            </p>
          </div>
          <div className="flex flex-col gap-6 max-w-5xl mx-auto">
            {detailedServices.map((service) => {
              const Icon = service.icon
              return (
                <Card key={service.title} className="border-border hover:shadow-lg transition-shadow w-full">
                  <CardContent className="pt-8 pb-8">
                    <div className="flex flex-col md:flex-row items-start gap-6">
                      <div className="w-full md:w-[40%] flex-shrink-0">
                        <Image
                          src={service.image || "/placeholder.svg"}
                          alt={service.title}
                          width={400}
                          height={300}
                          className="rounded-lg object-cover w-full h-[200px] md:h-[250px]"
                        />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-start gap-4 mb-3">
                          <div className="w-12 h-12 rounded-full bg-[#328251]/10 flex items-center justify-center flex-shrink-0">
                            <Icon className="w-6 h-6 text-[#328251]" />
                          </div>
                          <h3 className="text-xl font-bold">{service.title}</h3>
                        </div>
                        <p className="text-muted-foreground leading-relaxed mb-4">{service.description}</p>
                        <Link href="https://wa.me/5491234567890" target="_blank" rel="noopener noreferrer">
                          <Button className="bg-[#328251] hover:bg-[#27613f] text-white">
                            <MessageCircle className="w-4 h-4 mr-2" />
                            Contactanos
                          </Button>
                        </Link>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <Card className="bg-gradient-to-r from-[#328251] to-[#27613f] border-0 text-white">
            <CardContent className="p-12 text-center">
              <h2 className="text-4xl font-bold mb-4">¿Listo para Generar tu Propia Energía?</h2>
              <p className="text-lg mb-8 max-w-2xl mx-auto opacity-90">
                Contáctanos hoy y recibe una cotización personalizada para tu proyecto de energía renovable
              </p>
              <Link href="https://wa.me/5491234567890" target="_blank" rel="noopener noreferrer">
                <Button size="lg" variant="outline" className="bg-white text-[#328251] hover:bg-gray-100 font-semibold">
                  Contactar Ahora
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </section>

      <Footer variant="euroenergia" />
    </div>
  )
}
