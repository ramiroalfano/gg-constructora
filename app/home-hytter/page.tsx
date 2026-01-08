import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { WhatsAppButtonHytter } from "@/components/whatsapp-button-hytter"
import { CheckCircle2, CreditCard, Clock, Leaf, Star, Palette } from "lucide-react"
import Image from "next/image"

export default function HomeHytterPage() {
  const features = [
    {
      icon: CreditCard,
      title: "Planes de Pago",
      description: "Hasta 24 cuotas para que puedas cumplir tu sueño",
    },
    {
      icon: Clock,
      title: "Entregas Rápidas",
      description: "Construimos y entregamos en 90 días hábiles",
    },
    {
      icon: Leaf,
      title: "Amigables con el Medio Ambiente",
      description: "Construcción ecológica y sostenible",
    },
    {
      icon: Star,
      title: "Únicas en el Mercado",
      description: "Diseños exclusivos de calidad escandinava",
    },
    {
      icon: Palette,
      title: "Personalizables",
      description: "Adaptamos cada proyecto según tus necesidades",
    },
  ]

  const models = [
    {
      name: "Modelo Básico",
      size: "36m²",
      description: "Un monoambiente totalmente habitable",
      distribution: ["Living-Comedor", "Cocina Integrada", "Baño Completo", "1 Dormitorio"],
      features: [
        "Aberturas de PVC con DVH",
        "Pisos Vinílicos símil madera",
        "Revestimientos cerámicos",
        "Grifería FV",
        "Aislamiento térmico en paredes y techos",
        "Revestimiento exterior siding símil madera",
      ],
      badge: "Accesible",
      image: "/modern-compact-cabin-home-exterior.jpg",
    },
    {
      name: "Modelo Premium",
      size: "40m²",
      description: "Monoambiente con galería semicubierta",
      distribution: ["Living-Comedor", "Cocina Integrada", "Baño Completo", "1 Dormitorio", "Galería"],
      features: [
        "Aberturas de PVC con DVH",
        "Pisos Porcelanato símil madera",
        "Mesada de cocina de Silestone",
        "Aire Acondicionado frío/calor",
        "Horno eléctrico",
        "Aislamiento térmico premium",
      ],
      badge: "Popular",
      image: "/premium-cabin-with-covered-gallery.jpg",
    },
    {
      name: "Modelo Einar",
      size: "Personalizable",
      description: "Inspirado en las casas del Río Glomma, Noruega",
      distribution: [
        "Interiores en maderos estacionados",
        "Amplios ventanales",
        "Techos empinados",
        "Estilo minimalista",
      ],
      features: [
        "Sistema eléctrico fotovoltaico",
        "Mesadas de algarrobo",
        "Interiores revestidos en guayubira y quebracho",
        "Sistema de radiación controlada",
        "Portales de vidrios insonorizados 4+4",
        "Biodigestores autolimpiantes",
      ],
      badge: "Premium",
      image: "/scandinavian-cabin-steep-roof-large-windows.jpg",
    },
    {
      name: "Modelo Sven",
      size: "Personalizable",
      description: "Vivienda inspirada en los bosques de Scandinavia",
      distribution: ["Altos techos", "Amplios ventanales", "Integración con paisaje", "Diseño luminoso"],
      features: [
        "Sistema eléctrico fotovoltaico",
        "Mesadas y muebles de algarrobo",
        "Elementos de toilette Deca Piazza",
        "Smart TV incluida",
        "Pisos térmicos de madera tarugado",
        "Calefón electrónico",
      ],
      badge: "Exclusivo",
      image: "/luxury-scandinavian-forest-cabin-tall-ceilings.jpg",
    },
    {
      name: "Modelo Helsinki",
      size: "Compacto",
      description: "Entorno minimalista nórdico ideal para vacaciones",
      distribution: ["Diseño compacto", "Ambientes integrados", "Rodeado de naturaleza"],
      features: [
        "Aire acondicionado split frío/calor",
        "Mesada de Inox con grifería FV",
        "Elementos Ferrum",
        "Smart TV",
        "Pisos tipo flotante símil alemanes",
        "Biodigestores autolimpiantes",
      ],
      badge: "Vacacional",
      image: "/compact-minimalist-nordic-cabin-vacation-home.jpg",
    },
    {
      name: "Modelo Lodge",
      size: "Amplio",
      description: "Diseño inspirado en las casas vikingas",
      distribution: ["Construcción con madera de barco", "Entrada destacada", "Espacios amplios"],
      features: [
        "Aire acondicionado split o estufa a leña",
        "Mesada de Inox con bacha y grifería FV",
        "Interiores en maderas locales",
        "Aberturas de hierro tornado pintado",
        "Puertas internas MDF pintadas",
        "Portales de vidrios 2+2",
      ],
      badge: "Rústico",
      image: "/viking-inspired-a-frame-cabin-wood-exterior.jpg",
    },
    {
      name: "Modelo Cloe",
      size: "Modular",
      description: "Dormitorios modulares que se ensamblan según tu preferencia",
      distribution: ["Diseño apilable", "Estructura versátil", "Crea tu espacio ideal", "Configuración flexible"],
      features: [
        "Sistema de ensamble personalizable",
        "Ventanas circulares panorámicas",
        "Deck de madera integrado",
        "Interiores completos con cama",
        "Ideal para emprendimientos turísticos",
        "Rápido montaje",
      ],
      badge: "Modular",
      image: "/modular-stackable-cabin-dorm-circular-window.jpg",
    },
    {
      name: "Modelo Glomma - Piscina",
      size: "20 FT / 40 FT",
      description: "Natatorio de contenedor personalizable con tecnología premium",
      distribution: [
        "20 FT: 2.44m ancho x 6m largo x 2.59m alto",
        "40 FT: 2.44m ancho x 12m largo x 2.59m alto",
        "Sala de máquinas interna",
        "Base de sustentación requerida",
      ],
      features: [
        "Jacuzzi integrado",
        "Climatización",
        "Iluminación LED subacuática",
        "Hidromasaje localizado",
        "Sistema de cierre automático",
        "Garantía de construcción: 10 años",
      ],
      badge: "Premium Pool",
      image: "/shipping-container-pool-with-deck-illuminated-wate.jpg",
    },
    {
      name: "Módulos Comerciales",
      size: "Personalizable",
      description: "Creamos módulos para tu emprendimiento - Bar, Café, y más",
      distribution: [
        "Diseño según tipo de negocio",
        "Proyecto Bar Río disponible",
        "Plataformas superiores opcionales",
        "Deck integrado",
      ],
      features: [
        "Contenedores adaptados",
        "Interiores de madera",
        "Toldos retráctiles",
        "Escaleras de acceso",
        "Iluminación integrada",
        "Listo para operar",
      ],
      badge: "Comercial",
      image: "/shipping-container-bar-cafe-with-deck-and-awning.jpg",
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
          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-6">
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

      <section className="py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <Badge className="mb-4 bg-[rgba(251,180,18,1)] text-black">Nuestros Modelos</Badge>
            <h2 className="text-4xl font-bold mb-4">Catálogo Hytter</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Descubrí nuestros modelos de cabañas escandinavas, desde opciones accesibles hasta diseños premium con
              tecnología de vanguardia
            </p>
          </div>

          <div className="space-y-8 max-w-6xl mx-auto">
            {models.map((model, index) => (
              <Card key={model.name} className="border-border hover:shadow-lg transition-shadow overflow-hidden">
                {/* 50/50 split layout - alternating image position */}
                <div className={`grid md:grid-cols-2 gap-0 ${index % 2 === 1 ? "md:flex-row-reverse" : ""}`}>
                  {/* Image Section - 50% */}
                  <div
                    className={`relative h-[400px] w-full overflow-hidden bg-muted ${index % 2 === 1 ? "md:order-2" : ""}`}
                  >
                    <Image
                      src={model.image || "/placeholder.svg"}
                      alt={model.name}
                      fill
                      className="object-cover transition-transform hover:scale-105"
                    />
                  </div>

                  {/* Content Section - 50% */}
                  <CardContent className={`pt-6 flex flex-col justify-center ${index % 2 === 1 ? "md:order-1" : ""}`}>
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="text-2xl font-bold mb-1">{model.name}</h3>
                        <p className="text-[rgba(251,180,18,1)] font-semibold">{model.size}</p>
                      </div>
                      <Badge variant="secondary" className="bg-[rgba(251,180,18,0.1)] text-[rgba(251,180,18,1)]">
                        {model.badge}
                      </Badge>
                    </div>

                    <p className="text-muted-foreground mb-4 text-sm">{model.description}</p>

                    <div className="mb-4">
                      <h4 className="font-semibold mb-2 text-sm">Distribución:</h4>
                      <ul className="space-y-1">
                        {model.distribution.slice(0, 4).map((item, idx) => (
                          <li key={idx} className="text-sm text-muted-foreground flex items-start">
                            <CheckCircle2 className="w-4 h-4 mr-2 text-[rgba(251,180,18,1)] flex-shrink-0 mt-0.5" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mb-6">
                      <h4 className="font-semibold mb-2 text-sm">Características destacadas:</h4>
                      <ul className="space-y-1">
                        {model.features.slice(0, 3).map((feature, idx) => (
                          <li key={idx} className="text-sm text-muted-foreground flex items-start">
                            <CheckCircle2 className="w-4 h-4 mr-2 text-[rgba(251,180,18,1)] flex-shrink-0 mt-0.5" />
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <Button className="w-full bg-[rgba(251,180,18,1)] hover:bg-[rgba(251,180,18,0.9)] text-black">
                      Más Información
                    </Button>
                  </CardContent>
                </div>
              </Card>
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

      {/* Promotional CTA Section with QR code and cabin image */}
      <section className="py-24 bg-gradient-to-br from-background to-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
            {/* QR Code Card */}
            <div className="flex justify-center md:justify-end">
              <Card className="bg-white p-8 text-center shadow-xl max-w-sm">
                <CardContent className="pt-6">
                  <Image
                    src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Captura%20de%20pantalla%202026-01-08%20203426-7lLMZI5VaTxY0K6kgVyb39SnIK0iGx.png"
                    alt="QR Code Hytter WhatsApp"
                    width={280}
                    height={350}
                    className="mx-auto"
                  />
                </CardContent>
              </Card>
            </div>

            {/* Promotional Content */}
            <div className="space-y-6">
              <div className="relative h-[400px] rounded-lg overflow-hidden shadow-2xl">
                <Image src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Captura%20de%20pantalla%202026-01-08%20203710-32Ve2ePemCIGewmzEKz4tNjTGiBgWN.png" alt="Creamos la casa de tus sueños" fill className="object-contain" />
              </div>

              <div className="space-y-4 text-lg">
                <p className="flex items-start gap-3">
                  <span className="text-[rgba(251,180,18,1)] font-bold">|</span>
                  <span>Conocé nuestros modelos exclusivos de Casas y Dormis.</span>
                </p>
                <p className="flex items-start gap-3">
                  <span className="text-[rgba(251,180,18,1)] font-bold">|</span>
                  <span>Arquitectura escandinava única en el país.</span>
                </p>
                <p className="flex items-start gap-3">
                  <span className="text-[rgba(251,180,18,1)] font-bold">|</span>
                  <span>Construcción 100% amigable con el medio ambiente.</span>
                </p>
                <p className="flex items-start gap-3">
                  <span className="text-[rgba(251,180,18,1)] font-bold">|</span>
                  <span>La mejor financiación del mercado.</span>
                </p>
              </div>

              <div className="pt-4">
                
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />

      <WhatsAppButtonHytter />
    </div>
  )
}
