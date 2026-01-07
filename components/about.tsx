import { Building2, Users, Award, TrendingUp } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

export function About() {
  const stats = [
    {
      icon: Building2,
      number: "150+",
      label: "Proyectos Completados",
    },
    {
      icon: Users,
      number: "200+",
      label: "Profesionales",
    },
    {
      icon: Award,
      number: "15+",
      label: "Años de Experiencia",
    },
  ]

  return (
    <section id="nosotros" className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-balance">Excelencia en Construcción</h2>
          <p className="text-lg text-muted-foreground text-pretty">
            somos una empresa de construccion dedicada a la obra civil con mas de 15 años de experiencia que avalan nuestra calidad y eficacia
Servicios o productos principales: obras civiles, montajes industriales, obras electromecanicas y galpones
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-16 max-w-4xl mx-auto">
          {stats.map((stat) => {
            const Icon = stat.icon
            return (
              <Card key={stat.label} className="border-border">
                <CardContent className="pt-6 text-center">
                  <Icon className="w-12 h-12 mx-auto mb-4 text-foreground" />
                  <div className="text-4xl font-bold mb-2 text-foreground">{stat.number}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </CardContent>
              </Card>
            )
          })}
        </div>

        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h3 className="text-3xl font-bold mb-4">Nuestra Misión</h3>
            <p className="text-muted-foreground mb-4">
              Utilizar la mejor calidad en los materiales de construccion, eficiencia, responsabilidad y confianza
            </p>
            <h3 className="text-3xl font-bold mb-4 mt-8">Nuestra Visión</h3>
            <p className="text-muted-foreground">
              Ser la constructora más reconocida por su innovación, calidad y compromiso con el desarrollo sostenible en
              la región.
            </p>
          </div>
          <div className="relative h-96 rounded-lg overflow-hidden">
            <img src="/us.jpeg" alt="Equipo de construcción" className="w-full h-full object-cover" />
          </div>
        </div>
      </div>
    </section>
  )
}
