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
      number: "25+",
      label: "Años de Experiencia",
    },
    {
      icon: TrendingUp,
      number: "98%",
      label: "Satisfacción Cliente",
    },
  ]

  return (
    <section id="nosotros" className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-balance">Excelencia en Construcción</h2>
          <p className="text-lg text-muted-foreground text-pretty">
            En ProBuild, transformamos ideas en realidades construidas. Nuestro compromiso con la calidad, innovación y
            cumplimiento de plazos nos posiciona como líderes en la industria de la construcción.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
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
              Desarrollar proyectos de construcción que superen las expectativas de nuestros clientes, utilizando
              tecnología de vanguardia y procesos sostenibles.
            </p>
            <h3 className="text-3xl font-bold mb-4 mt-8">Nuestra Visión</h3>
            <p className="text-muted-foreground">
              Ser la constructora más reconocida por su innovación, calidad y compromiso con el desarrollo sostenible en
              la región.
            </p>
          </div>
          <div className="relative h-96 rounded-lg overflow-hidden">
            <img src="/professional-construction-team-at-modern-building-.jpg" alt="Equipo de construcción" className="w-full h-full object-cover" />
          </div>
        </div>
      </div>
    </section>
  )
}
