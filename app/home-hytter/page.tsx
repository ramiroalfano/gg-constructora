import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { WhatsAppButtonHytter } from "@/components/whatsapp-button-hytter"
import { Home, Zap, TreePine, Award } from "lucide-react"
import Image from "next/image"

export default function HomeHytterPage() {
  const features = [
    {
      icon: Home,
      title: "Diseño Modular",
      description: "Construcciones flexibles y personalizables según tus necesidades",
    },
    {
      icon: Zap,
      title: "Eficiencia Energética",
      description: "Ahorro de hasta 70% en consumo energético",
    },
    {
      icon: TreePine,
      title: "Materiales Sostenibles",
      description: "Construcción ecológica con materiales de primera calidad",
    },
    {
      icon: Award,
      title: "Calidad Escandinava",
      description: "Estándares europeos de construcción y diseño",
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <section className="relative pt-24 pb-16 min-h-[600px] flex items-center justify-center">
        {/* Background Image */}
        <div
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: "url(/images/bannerhy.jpeg)",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70 z-0" />

        {/* Content Container */}
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            {/* Logo */}
            <div className="mb-8 flex justify-center">
              <Image
                src="/images/logohy2.png"
                alt="Logo Hytter"
                width={300}
                height={150}
                className="object-contain drop-shadow-2xl"
              />
            </div>

            {/* Text Content */}
            <Badge className="mb-4 bg-cyan-500 text-black">Vivienda Modular</Badge>

            <p className="text-xl text-white/90 mb-8 text-pretty">
              somos una empresa de construccion que construye cabañas escandinavas (NO prefabricadas) de maxima calidad,
              en materiales naturales, teniendo en cuenta el medioambiente para la estetica de las cabañas integrandolas
              en el y para el cuidado de el mismo.
            </p>
            <Button
              size="lg"
              className="bg-[rgba(251,180,18,1)] hover:bg-[rgba(251,180,18,0.9)] text-black rounded-full font-semibold"
            >
              Solicitar Cotización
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
                    <Icon className="w-12 h-12 mb-4 text-[rgba(251,180,18,1)]" />
                    <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                    <p className="text-muted-foreground text-sm">{feature.description}</p>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* Image Gallery */}
      <section className="py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold mb-12 text-center">Galería de Proyectos</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="relative h-80 rounded-lg overflow-hidden group">
                <img
                  src={`/modern-scandinavian-modular-home-exterior-.jpg?height=400&width=600&query=modern scandinavian modular home exterior ${i}`}
                  alt={`Home Hytter ${i}`}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Button
              size="lg"
              className="bg-[rgba(251,180,18,1)] hover:bg-[rgba(251,180,18,0.9)] text-black rounded-full font-semibold"
            >
              Cotizar Proyecto
            </Button>
          </div>
        </div>
      </section>

      <Footer />

      <WhatsAppButtonHytter />
    </div>
  )
}
