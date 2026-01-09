import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { MapPin, Calendar } from "lucide-react"
import Image from "next/image"

export function CompletedProjects() {
  const projects = [
    {
      title: "Torres Residenciales Vista Mar",
      location: "Ciudad Capital",
      year: "2024",
      category: "Residencial",
      description: "Complejo residencial de lujo con 200 unidades, amenidades premium y vista al mar.",
      image: "/modern-luxury-residential-towers-ocean-view.jpg",
    },
    {
      title: "Centro Comercial Metropolitano",
      location: "Zona Norte",
      year: "2023",
      category: "Comercial",
      description: "Centro comercial de 50,000 m² con más de 150 locales y área de entretenimiento.",
      image: "/modern-shopping-mall-exterior-architecture.jpg",
    },
    {
      title: "Planta Industrial TechCorp",
      location: "Zona Industrial",
      year: "2023",
      category: "Industrial",
      description: "Instalaciones industriales de última generación con tecnología automatizada.",
      image: "/modern-manufacturing-facility.jpg",
    },
    {
      title: "Conjunto Habitacional Los Pinos",
      location: "Zona Sur",
      year: "2022",
      category: "Residencial",
      description: "120 casas unifamiliares con áreas verdes y espacios recreativos.",
      image: "/modern-residential-housing-complex-green-spaces.jpg",
    },
    {
      title: "Edificio Corporativo Skyline",
      location: "Distrito Financiero",
      year: "2022",
      category: "Corporativo",
      description: "Torre de oficinas de 30 pisos con certificación LEED.",
      image: "/modern-corporate-office-tower-glass-facade.jpg",
    },
    {
      title: "Hospital Regional Del Valle",
      location: "Valle Central",
      year: "2021",
      category: "Salud",
      description: "Complejo hospitalario con 250 camas y equipamiento de última generación.",
      image: "/modern-hospital-building-medical-center.jpg",
    },
  ]

  return (
    <section id="realizados" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-balance">Proyectos Realizados</h2>
          <p className="text-lg text-muted-foreground text-pretty">
            Conoce nuestros proyectos completados que han transformado ciudades y mejorado la calidad de vida de miles
            de personas.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <Card
              key={project.title}
              className="overflow-hidden group cursor-pointer hover:shadow-lg transition-shadow"
            >
              <div className="relative h-64 overflow-hidden bg-muted">
                <Image
                  src={project.image || "/placeholder.svg"}
                  alt={project.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
                <Badge className="absolute top-4 right-4 text-secondary-foreground bg-black z-10">
                  {project.category}
                </Badge>
              </div>
              <CardContent className="p-6">
                <h3 className="text-xl font-bold mb-3 text-balance">{project.title}</h3>
                <p className="text-sm text-muted-foreground mb-4 text-pretty">{project.description}</p>
                <div className="flex items-center gap-4 text-xs text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <MapPin className="w-4 h-4" />
                    {project.location}
                  </div>
                  <div className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    {project.year}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
