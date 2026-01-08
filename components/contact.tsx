"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Mail, Phone, MapPin, Clock, Building } from "lucide-react"

export function Contact() {
  return (
    <section id="contacto" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-balance">Conversemos Sobre Tu Proyecto</h2>
          <p className="text-lg text-muted-foreground text-pretty">
            ¿Tienes un proyecto en mente? Contáctanos y te ayudaremos a hacerlo realidad con nuestra experiencia y
            profesionalismo.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8">
            <Card className="shadow-lg">
              <CardContent className="p-8">
                <div className="flex items-start gap-4">
                  <div className="w-14 h-14 rounded-full bg-cyan-500/10 flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-7 h-7 text-cyan-500" />
                  </div>
                  <div>
                    <div className="font-bold text-xl mb-2">Dirección</div>
                    <div className="text-muted-foreground text-base leading-relaxed">
                      Av. Construcción 123, Torre ProBuild
                      <br />
                      Ciudad Capital, CP 12345
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-lg">
              <CardContent className="p-8">
                <div className="flex items-start gap-4">
                  <div className="w-14 h-14 rounded-full bg-cyan-500/10 flex items-center justify-center flex-shrink-0">
                    <Phone className="w-7 h-7 text-cyan-500" />
                  </div>
                  <div>
                    <div className="font-bold text-xl mb-2">Teléfono</div>
                    <div className="text-muted-foreground text-base leading-relaxed">
                      +123 456 7890
                      <br />
                      +123 456 7891
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-lg">
              <CardContent className="p-8">
                <div className="flex items-start gap-4">
                  <div className="w-14 h-14 rounded-full bg-cyan-500/10 flex items-center justify-center flex-shrink-0">
                    <Mail className="w-7 h-7 text-cyan-500" />
                  </div>
                  <div>
                    <div className="font-bold text-xl mb-2">Email</div>
                    <div className="text-muted-foreground text-base leading-relaxed">
                      info@probuild.com
                      <br />
                      proyectos@probuild.com
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-lg">
              <CardContent className="p-8">
                <div className="flex items-start gap-4">
                  <div className="w-14 h-14 rounded-full bg-cyan-500/10 flex items-center justify-center flex-shrink-0">
                    <Clock className="w-7 h-7 text-cyan-500" />
                  </div>
                  <div>
                    <div className="font-bold text-xl mb-2">Horario de Atención</div>
                    <div className="text-muted-foreground text-base leading-relaxed">
                      Lunes a Viernes: 8:00 AM - 6:00 PM
                      <br />
                      Sábados: 9:00 AM - 1:00 PM
                      <br />
                      Domingos: Cerrado
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mt-8">
            <Card className="shadow-lg md:col-span-2">
              <CardContent className="p-8">
                <div className="flex items-start gap-4">
                  <div className="w-14 h-14 rounded-full bg-cyan-500/10 flex items-center justify-center flex-shrink-0">
                    <Building className="w-7 h-7 text-cyan-500" />
                  </div>
                  <div>
                    <div className="font-bold text-xl mb-2">Acerca de Guadalupe Group</div>
                    <div className="text-muted-foreground text-base leading-relaxed">
                      Somos una empresa constructora con amplia experiencia en proyectos residenciales, comerciales e
                      industriales. Nuestro compromiso es entregar obras de calidad, cumpliendo con los más altos
                      estándares de seguridad y sostenibilidad. Contáctanos para discutir tu próximo proyecto.
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
