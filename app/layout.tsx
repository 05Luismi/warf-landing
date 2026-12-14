import type { Metadata, Viewport } from "next"
import { Inter } from "next/font/google"

import "./globals.css"
import { CookieBanner } from "@/components/cookie-banner"
import { SiteFooter } from "@/components/site-footer"
import { SiteHeader } from "@/components/site-header"

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "700", "900"],
  variable: "--font-inter",
  display: "swap",
})

export const metadata: Metadata = {
  title: {
    default: "WARF · La vida consciente merece dignidad",
    template: "%s · WARF",
  },
  description:
    "World Animals Rights Foundation: una comunidad libre y gratuita que defiende la dignidad de todos los seres vivos. Únete sin cuotas ni compromisos.",
  openGraph: {
    title: "WARF · La vida consciente merece dignidad",
    description:
      "Únete gratis a una comunidad que defiende la dignidad de toda vida consciente.",
    locale: "es_ES",
    type: "website",
  },
}

export const viewport: Viewport = {
  themeColor: "#171717",
  colorScheme: "dark",
}

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es" className={inter.variable}>
      <body className="min-h-svh">
        <a
          href="#contenido"
          className="sr-only z-[60] rounded-lg bg-cloud px-4 py-3 font-bold text-obsidian focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          Saltar al contenido
        </a>
        <SiteHeader />
        <main id="contenido" tabIndex={-1} className="outline-none">
          {children}
        </main>
        <SiteFooter />
        <CookieBanner />
      </body>
    </html>
  )
}
