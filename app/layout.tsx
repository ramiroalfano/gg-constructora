import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Guadalupe Group",
  description: "Empresa constructora líder con proyectos de alta calidad en todo el país",
  icons: {
    icon: [
      {
        url: "/images/footer-logo.png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/images/footer-logo.png",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: "/images/footer-logo.png",
        type: "image/svg+xml",
      },
    ],
    apple: "/apple-icon.png",
  },
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es">
      <body className={`font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
