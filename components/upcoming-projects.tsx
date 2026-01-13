import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { MapPin, ArrowRight } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

export function UpcomingProjects() {
  const projects = [
    {
      title: "Home Hytter",
      location: "Construcciones Modulares",
      category: "Vivienda Modular",
      description: "Casas modulares de diseño escandinavo con la mejor calidad y eficiencia energética.",
      image: "/images/whatsapp-20image-202026-01-05-20at-2014.jpeg",
      href: "/home-hytter",
    },
    {
      title: "Cabañas",
      location: "Refugios Naturales",
      category: "Construcción Ecológica",
      description: "Cabañas de madera en armonía con la naturaleza, diseñadas para el confort y la sostenibilidad.",
      image: "/imghytter/modfri2.jpeg",
      href: "/cabanas",
    },
    {
      title: "Home Euroenergia",
      location: "Eficiencia Energética",
      category: "Energía Renovable",
      description: "Soluciones de energía renovable para hogares sostenibles con tecnología europea de vanguardia.",
      image: "/images/be601da691b22ffb6e57dd9cb30dd719-20-281-29.jpg",
      href: "/home-euroenergia",
    },
    {
      title: "Servicios",
      location: "Soluciones Integrales",
      category: "Construcción",
      description:
        "Servicios completos de construcción, diseño y consultoría para proyectos residenciales y comerciales.",
      image: "/images/be601da691b22ffb6e57dd9cb30dd719-20-281-29.jpg",
      href: "/servicios",
    },
  ]

  return (
    <section id="futuros" className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-balance">Nuestras Especialidades</h2>
          <p className="text-lg text-muted-foreground text-pretty">
            Descubre las áreas en las que nos especializamos y cómo podemos ayudarte a construir el proyecto de tus
            sueños.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project) => (
            <Link key={project.title} href={project.href}>
              <Card className="overflow-hidden group hover:shadow-xl transition-all hover:-translate-y-1 cursor-pointer h-full">
                <div className="relative h-80 overflow-hidden">
                  <img
                    src={project.image || "/images/logohy2.png"}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-4 right-4">
                    <Badge className="text-secondary-foreground bg-primary">{project.category}</Badge>
                  </div>
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300 flex items-center justify-center">
                    {project.title === "Home Hytter" || project.title === "Cabañas" ? (
                      <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center gap-3 rounded-xl p-6 bg-card-foreground">
                        <Image
                          src="/images/logohy2.png"
                          alt="Hytter Logo"
                          width={120}
                          height={40}
                          className="object-contain"
                        />
                        <span className="text-[rgb(251,180,18)] font-semibold text-lg">Visita Hytter</span>
                      </div>
                    ) : project.title === "Home Euroenergia" || project.title === "Servicios" ? (
                      <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center gap-3 rounded-xl p-6 bg-card-foreground">
                        <Image
                          src="/images/logoeu2.png"
                          alt="Euroenergia Logo"
                          width={120}
                          height={40}
                          className="object-contain"
                        />
                        <span className="text-[#328251] font-semibold text-lg">Visita Euroenergia</span>
                      </div>
                    ) : (
                      <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-cyan-500 rounded-full p-3">
                        <ArrowRight className="w-6 h-6 text-black" />
                      </div>
                    )}
                  </div>
                </div>
                <CardContent className="p-6">
                  <h3
                    className={`text-2xl font-bold mb-3 text-balance transition-colors ${
                      project.title === "Home Hytter" || project.title === "Cabañas"
                        ? "group-hover:text-[rgb(251,180,18)]"
                        : "group-hover:text-[#328251]"
                    }`}
                  >
                    {project.title}
                  </h3>
                  <p className="text-muted-foreground mb-4 text-pretty">{project.description}</p>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <MapPin className="w-4 h-4" />
                    {project.location}
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
