import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Sun, Wind, Phone, MapPin, Mail, ArrowRight } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

export default function HomeEuroenergiaPage() {
  const services = [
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

  const benefits = [
    "Reducción significativa en los costos de electricidad",
    "Sistemas diseñados para maximizar la producción energética",
    "Tecnología de alta calidad y componentes certificados",
    "Durabilidad y alto rendimiento garantizado",
    "Soluciones adaptadas a las necesidades de cada cliente",
    "Soporte técnico especializado",
  ]

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <section className="relative w-full overflow-hidden h-screen">
        {/* Full-screen banner that fills both width and height */}
        <div className="absolute inset-0 w-full h-full top-0 z-0">
          <Image
            src="/images/bannereu2.jpg"
            alt="Euroenergia Banner"
            fill
            priority
            className="object-cover w-full h-full"
          />
        </div>

        {/* Gradient Overlay (darker to improve contrast) */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/70 to-black/85 z-10" />

        {/* Content Container (centred, over the banner) */}
        <div className="relative z-20 h-screen flex items-center">
          <div className="max-w-4xl mx-auto text-center px-4">
            <Badge className="mb-4 bg-green-400 text-black">Energía Renovable</Badge>
            {/* Replace title text with logo image */}
            <div className="mb-6 flex justify-center">
              <Image
                src="/images/logoeu.png"
                alt="Logo Euroenergia"
                width={360}
                height={120}
                className="object-contain"
                priority
              />
            </div>
            <p className="text-xl text-white mb-8 text-pretty">Impulsados por el sol, movidos por el viento</p>
            <Button size="lg" className="bg-green-400 hover:bg-green-500 text-black rounded-full">
              Más Información
            </Button>
          </div>
        </div>
      </section>

      <section className="py-24"></section>

      <section className="py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold mb-6">Beneficios</h2>
              <p className="text-lg text-muted-foreground mb-8">
                La reducción significativa en los costos de electricidad, ya que nuestros sistemas están diseñados para
                maximizar la producción energética según las necesidades reales de cada cliente. Además, trabajamos con
                tecnología de alta calidad y componentes certificados, lo que garantiza durabilidad y alto rendimiento.
              </p>
              <ul className="space-y-4">
                {benefits.map((benefit) => (
                  <li key={benefit} className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-green-400 flex items-center justify-center flex-shrink-0 mt-1">
                      <svg className="w-4 h-4 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span className="text-lg">{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative h-96 rounded-lg overflow-hidden">
              <img
                src="/images/be601da691b22ffb6e57dd9cb30dd719.jpg"
                alt="Casa con paneles solares"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Contact Information Section */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Contáctanos</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Dedicados al desarrollo de energías limpias y un mundo más sustentable
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto mb-8">
            <Card className="border-green-400/50 hover:border-green-400 transition-colors">
              <CardContent className="pt-6 text-center">
                <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-green-400/10 flex items-center justify-center">
                  <Phone className="w-6 h-6 text-green-400" />
                </div>
                <h3 className="text-lg font-semibold mb-2">Teléfono</h3>
                <a href="tel:+5491136098035" className="text-muted-foreground hover:text-green-400 transition-colors">
                  +54 9 11 3609-8035
                </a>
              </CardContent>
            </Card>

            <Card className="border-green-400/50 hover:border-green-400 transition-colors">
              <CardContent className="pt-6 text-center">
                <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-green-400/10 flex items-center justify-center">
                  <svg className="w-6 h-6 text-green-400" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                </div>
                <h3 className="text-lg font-semibold mb-2">WhatsApp</h3>
                <a
                  href="https://wa.me/5491136098035"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-green-400 transition-colors"
                >
                  +54 9 11 3609-8035
                </a>
              </CardContent>
            </Card>

            <Card className="border-green-400/50 hover:border-green-400 transition-colors">
              <CardContent className="pt-6 text-center">
                <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-green-400/10 flex items-center justify-center">
                  <Mail className="w-6 h-6 text-green-400" />
                </div>
                <h3 className="text-lg font-semibold mb-2">Email</h3>
                <a
                  href="mailto:ggconstrucciones123@gmail.com"
                  className="text-muted-foreground hover:text-green-400 transition-colors break-all"
                >
                  ggconstrucciones123@gmail.com
                </a>
              </CardContent>
            </Card>

            <Card className="border-green-400/50 hover:border-green-400 transition-colors">
              <CardContent className="pt-6 text-center">
                <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-green-400/10 flex items-center justify-center">
                  <MapPin className="w-6 h-6 text-green-400" />
                </div>
                <h3 className="text-lg font-semibold mb-2">Dirección</h3>
                <p className="text-muted-foreground text-sm">
                  Sarmiento 646, CABA
                  <br />
                  <span className="text-xs text-green-400">(SOLO CON CITA PREVIA)</span>
                </p>
              </CardContent>
            </Card>
          </div>

          <Link href="/servicios" className="block max-w-4xl mx-auto mb-8 group">
            <Card className="border-green-400/50 hover:border-green-400 transition-all hover:shadow-lg cursor-pointer">
              <CardContent className="p-8">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 rounded-full bg-green-400/10 flex items-center justify-center flex-shrink-0">
                      <Sun className="w-8 h-8 text-green-400" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold mb-2 group-hover:text-green-400 transition-colors">
                        Ver Nuestros Servicios
                      </h3>
                      <p className="text-muted-foreground">
                        Descubrí todos los servicios de energía renovable que ofrecemos
                      </p>
                    </div>
                  </div>
                  <ArrowRight className="w-8 h-8 text-green-400 group-hover:translate-x-2 transition-transform" />
                </div>
              </CardContent>
            </Card>
          </Link>

          <Card className="bg-gradient-to-r from-green-500 to-emerald-500 border-0 text-black max-w-4xl mx-auto">
            <CardContent className="p-8 text-center">
              <MapPin className="w-8 h-8 mx-auto mb-4" />
              <h3 className="text-2xl font-bold mb-2">Zona de Operación</h3>
              <p className="text-lg font-semibold">Toda la Argentina</p>
              <p className="text-sm mt-2 opacity-90">Servicios de Energía Eólica y Fotovoltaica</p>
            </CardContent>
          </Card>
        </div>
      </section>

      <Footer />
    </div>
  )
}
