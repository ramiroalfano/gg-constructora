import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Building2, Pencil, Settings, Users } from "lucide-react"

export default function ServiciosPage() {
  const services = [
    {
      icon: Building2,
      title: "Construcción",
      description:
        "Construcción de proyectos residenciales, comerciales e industriales con los más altos estándares de calidad.",
      items: ["Obra nueva", "Ampliaciones", "Remodelaciones", "Construcción modular"],
    },
    {
      icon: Pencil,
      title: "Diseño y Arquitectura",
      description: "Diseños arquitectónicos personalizados que combinan funcionalidad y estética.",
      items: ["Diseño arquitectónico", "Planos y permisos", "Diseño de interiores", "Renders 3D"],
    },
    {
      icon: Settings,
      title: "Ingeniería",
      description: "Soluciones de ingeniería estructural, eléctrica y sanitaria para todo tipo de proyectos.",
      items: ["Ingeniería estructural", "Instalaciones eléctricas", "Sistemas sanitarios", "Climatización"],
    },
    {
      icon: Users,
      title: "Consultoría",
      description: "Asesoría integral en todas las fases de tu proyecto de construcción.",
      items: ["Gestión de proyectos", "Inspección técnica", "Presupuestos", "Supervisión de obra"],
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-gradient-to-b from-black to-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <Badge className="mb-4 bg-cyan-500 text-black">Soluciones Integrales</Badge>
            <h1 className="text-5xl md:text-7xl font-bold mb-6 text-balance">Servicios</h1>
            <p className="text-xl text-muted-foreground mb-8 text-pretty">
              Ofrecemos servicios completos de construcción, diseño y consultoría para convertir tus proyectos en
              realidad con excelencia y profesionalismo.
            </p>
            <Button size="lg" className="bg-cyan-500 hover:bg-cyan-600 text-black rounded-full">
              Solicitar Cotización
            </Button>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8">
            {services.map((service) => {
              const Icon = service.icon
              return (
                <Card key={service.title} className="border-border">
                  <CardContent className="pt-6">
                    <Icon className="w-12 h-12 mb-4 text-cyan-400" />
                    <h3 className="text-2xl font-bold mb-3">{service.title}</h3>
                    <p className="text-muted-foreground mb-4">{service.description}</p>
                    <ul className="space-y-2">
                      {service.items.map((item) => (
                        <li key={item} className="flex items-center gap-2 text-sm">
                          <div className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold mb-12 text-center">Nuestro Proceso</h2>
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { step: "01", title: "Consulta Inicial", desc: "Analizamos tus necesidades y objetivos" },
              { step: "02", title: "Planificación", desc: "Desarrollamos el plan y presupuesto" },
              { step: "03", title: "Ejecución", desc: "Construimos con calidad y puntualidad" },
              { step: "04", title: "Entrega", desc: "Finalización y garantía de tu proyecto" },
            ].map((phase) => (
              <div key={phase.step} className="text-center">
                <div className="text-6xl font-bold text-cyan-400/20 mb-4">{phase.step}</div>
                <h3 className="text-xl font-bold mb-2">{phase.title}</h3>
                <p className="text-muted-foreground text-sm">{phase.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <Card className="bg-gradient-to-r from-cyan-500 to-blue-500 border-0 text-black">
            <CardContent className="p-12 text-center">
              <h2 className="text-4xl font-bold mb-4">¿Listo para Empezar tu Proyecto?</h2>
              <p className="text-lg mb-8 max-w-2xl mx-auto">
                Contáctanos hoy y recibe una cotización personalizada sin compromiso
              </p>
              <Button size="lg" variant="outline" className="bg-white text-black hover:bg-gray-100">
                Contactar Ahora
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>

      <Footer />
    </div>
  )
}
