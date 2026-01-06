import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { TreePine, Mountain, Heart, Hammer } from "lucide-react"

export default function CabanasPage() {
  const features = [
    {
      icon: TreePine,
      title: "Materiales Naturales",
      description: "Madera de primera calidad certificada y sostenible",
    },
    {
      icon: Mountain,
      title: "Integración Natural",
      description: "Diseños que se integran armoniosamente con el entorno",
    },
    {
      icon: Heart,
      title: "Confort Total",
      description: "Espacios acogedores diseñados para tu bienestar",
    },
    {
      icon: Hammer,
      title: "Construcción Artesanal",
      description: "Cada cabaña es única y construida con atención al detalle",
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-gradient-to-b from-black to-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <Badge className="mb-4 bg-cyan-500 text-black">Construcción Ecológica</Badge>
            <h1 className="text-5xl md:text-7xl font-bold mb-6 text-balance">Cabañas</h1>
            <p className="text-xl text-muted-foreground mb-8 text-pretty">
              Refugios naturales de madera que te conectan con la naturaleza. Diseñadas para ofrecer confort y
              sostenibilidad en perfecta armonía con el medio ambiente.
            </p>
            <Button size="lg" className="bg-cyan-500 hover:bg-cyan-600 text-black rounded-full">
              Explorar Diseños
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
                    <Icon className="w-12 h-12 mb-4 text-cyan-400" />
                    <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                    <p className="text-muted-foreground text-sm">{feature.description}</p>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* Models Section */}
      <section className="py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold mb-12 text-center">Modelos Disponibles</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { name: "Cabaña Bosque", size: "45m²", rooms: "1 Habitación" },
              { name: "Cabaña Montaña", size: "65m²", rooms: "2 Habitaciones" },
              { name: "Cabaña Lago", size: "85m²", rooms: "3 Habitaciones" },
            ].map((model, i) => (
              <Card key={model.name} className="overflow-hidden">
                <div className="relative h-64">
                  <img
                    src={`/wooden-cabin-in-nature-.jpg?height=400&width=600&query=wooden cabin in nature ${i + 1}`}
                    alt={model.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <CardContent className="p-6">
                  <h3 className="text-2xl font-bold mb-2">{model.name}</h3>
                  <p className="text-muted-foreground mb-4">
                    {model.size} • {model.rooms}
                  </p>
                  <Button className="w-full bg-cyan-500 hover:bg-cyan-600 text-black">Ver Detalles</Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
