import type React from "react"
import type { Metadata } from "next"
import { Lora } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const _lora = Lora({
  subsets: ["latin"],
  weight: ["400", "700"],
  style: ["normal", "italic"],
})

export const metadata: Metadata = {
  title: "Guadalupe Group",
  description: "Empresa constructora líder con proyectos de alta calidad en todo el país",
  icons: {
    icon: [
      {
        url: "/images/2.png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/images/2.png",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: "/images/2.png",
        type: "image/svg+xml",
      },
    ],
    apple: "/apple-icon.png",
  },
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es">
      <body className={`font-sans antialiased ${_lora.className}`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
