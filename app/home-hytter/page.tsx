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
      name: "Modelo Frihet",
      size: "Personalizable",
      description: "Brinda un espacio confortable monoambiental de diferentes medidas. Es una solución rápida, funcional y espaciosa.",
      features: [
        "Energía eléctrica tradicional. Opcional energía fotovoltaica y eólica.",
        "Desagües: línea de aguas servidas y aguas grises en sistema Awaduct por métodos de contrapresión ",
        "Sistema de termofusion para agua fría y caliente en cocina y baño ",
        "Trabajo a pedido del cliente constituyendo  adicional al valor x m2",
        "Cubiertas: construidas en tiranteria metálica y chapa trapezoidal negra. Aislante térmico ignífugo",
      ],
      badge: "Accesible",
      image: "/imghytter/modfri2.jpeg",
    },
    {
      name: "Modelo Einar",
      size: "Personalizable",
      description: "Es una casa de interiores en maderosestacionados de estilo minimalista,con amplios ventanales, muy luminosa, confortable y con tecnología de primera generación.",
      features: [
"Sistema eléctrico de alimentacion fotovoltaica.",
"Mesadas y muebles de cocina de algarrobo.",
"Elementos de toilette marca deca piazza.",
"Interiores revestidos con madera estacionada de guayubira, quebracho pinotea y otros.",
"Aberturas de hierro tornado pintado al horno.",
"Pisos térmicos diferentes gama de maderas tarugado no flotante.",
"Sistema de radiación de temperatura controlada soft.",
"Portales de vidrios insonorizados de 4+4 ",
"Biodigestores tanques autolimpiantes.",
      ],
      badge: "Popular",
      image: "/imghytter/modei.png",
    },
    {
      name: "Modelo Sven",
      size: "Personalizable",
      description: "Vivienda inspirada en los bosques de Scandinavia, con susaltos techos y amplios ventanales para llenar el hogar de luz y ver el mejor paisaje de un amanecer o atardecer",
      features: [
"Sistema eléctrico de alimentacion fotovoltaica.",
"Mesadas y muebles de cocina de algarrobo.",
"Elementos de toilette marca deca piazza.",
"Interiores revestidos con madera estacionada de guayubira, quebracho pinotea y otros.",
"Aberturas de hierro tornado pintado al horno.",
"Pisos térmicos diferentes gama de maderas tarugado no flotante.",
"Sistema de radiación de temperatura controlada soft.",
"Portales de vidrios insonorizados de 4+4 ",
"Biodigestores tanques autolimpiantes.",
      ],
      badge: "Premium",
      image: "/imghytter/modsven.jpeg",
    },

    {
      name: "Modelo Helsinki",
      size: "Compacto",
      description: "Vivienda inspirada enlos entornos minimalistas nórdicos, ideales para disfrutar unas vacaciones rodeados de naturaleza.",
      features: [
"Aire acondicionado split frio/calor oestufa a leña.",
"Mesada de Inox con bacha y griferia monocomando FV.",
"Elementos de toilette marca Ferrum.",
"Interiores revestidos con maderas locales.",
"Calefón electrónico.",
"Smart TV.",
"Aberturas de hierro tornado pintado al horno.",
"Pisos tipo flotante trabajados de madera simil pisos alemanes.",
"Puertas internas de MDF standard pintadas.",
"Portales de vidrios de 2+2.",
"Biodigestores tanques autolimpiantes.",
      ],
      badge: "Vacacional",
      image: "/imghytter/modhel.png",
    },
    {
      name: "Modelo Lodge",
      size: "Amplio",
      description: "Su diseño está inspirado en las casas vikingas, las cuales eran construidas con madera de barcos y en su entrada tenian las partes mas importantes de los mismas.",
      features: [
"Aire acondicionado split frio/calor oestufa a leña.",
"Mesada de Inox con bacha y griferia monocomando FV.",
"Elementos de toilette marca Ferrum.",
"Interiores revestidos con maderas locales.",
"Calefón electrónico.",
"Smart TV.",
"Aberturas de hierro tornado pintado al horno.",
"Pisos tipo flotante trabajados de madera simil pisos alemanes.",
"Puertas internas de MDF standard pintadas.",
"Portales de vidrios de 2+2.",
"Biodigestores tanques autolimpiantes.",
      ],
      badge: "Rústico",
      image: "/imghytter/modlod.jpeg",
    },
    {
      name: "Modelo Cloe",
      size: "Modular",
      description: "Dormis exclusivos para Camping y Glamping.",
      features: [
"Construidos en su totalidad con hormigón H-30.",
"Malla de hierro aletado de 16mm.",
"Tiene medidas múltiples aunque la standard es 25 m2 (3,20 x 8,00 x 3,10 mts.)",
"Instalación eléctrica AA/FC.",
"Deck interno de nivelación.",
"Exclusa de extracción de aire.",
"Se pueden prolongar tantos tubos sean necesarios, según la capacidad del lote.",
"Son transportables.",
"Opcional * ventana lateral.",
      ],
      badge: "Modular",
      image: "/imghytter/modcam.png",
    },
    {
      name: "NATATORIOS EXCLUSIVOS Y A MEDIDA",
      size: "20 FT / 40 FT",
      description: "Modelo Glomma",
      features: [
                "20 FT: 2.44m ancho x 6m largo x 2.59m alto",
        "40 FT: 2.44m ancho x 12m largo x 2.59m alto",
        "Sala de máquinas interna",
        "Base de sustentación requerida",
"Jacuzzi.",
"Climatización.",
"Iluminación subacuática led con color a elección.",
"Hidromasaje localizado.",
"División interna.",
"Techado.",
"Vidrios laterales.",
"Sistema de cierre automático.",
"Deck de madera.",
      ],
      badge: "Premium Pool",
      image: "/imghytter/modpil.png",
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
        "Consultar modelos y diseños",
      ],
      badge: "Comercial",
      image: "/imghytter/modcaf.png",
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

                    <div className="mb-6">
                      <h4 className="font-semibold mb-2 text-sm">Características destacadas:</h4>
                      <ul className="space-y-1">
                        {model.features.map((feature, idx) => (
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
                <Image src="/imghytter/modelocont.jpeg" alt="Creamos la casa de tus sueños" fill className="object-cover" />
              </div>

              <div className="space-y-4 text-lg">
                                <h2 className="text-[rgba(251,180,18,1)] text-3xl font-bold mb-4">Creamos la casa de tus sueños</h2>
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
