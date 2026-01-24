import type React from "react"
import type { Metadata } from "next"
import { Crimson_Text, Inter } from "next/font/google"
import "./globals.css"
import { DebugPanel } from "@/components/debug-panel"
import { ConvexClientProvider } from "./ConvexClientProvider"

const crimsonText = Crimson_Text({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-serif",
  display: "swap",
})

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
})

export const metadata: Metadata = {
  title: "Tanzania Business Journal",
  description:
    "Intelligence for East African business. The weekly publication for Tanzania business professionals covering deals, regulation, mining, agriculture, infrastructure, and fintech.",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${crimsonText.variable} ${inter.variable}`}>
      <body>
        <ConvexClientProvider>
          {children}
          <DebugPanel />
        </ConvexClientProvider>
      </body>
    </html>
  )
}
