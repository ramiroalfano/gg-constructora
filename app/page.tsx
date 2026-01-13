import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { About } from "@/components/about"
import { CompletedProjects } from "@/components/completed-projects"
import { UpcomingProjects } from "@/components/upcoming-projects"
import { Contact } from "@/components/contact"
import { Footer } from "@/components/footer"
import { WhatsAppButton } from "@/components/whatsapp-button"

export default function Page() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <About />
      <UpcomingProjects />
      <CompletedProjects />
      <Contact />
      <Footer />
      <WhatsAppButton />
    </main>
  )
}
