import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { Providers } from "@/components/providers"
import { Toaster } from "@/components/ui/toaster"
import { PromoBar } from "@/components/ui/promo-bar"
import { Header } from "@/components/ui/header"
import { Footer } from "@/components/ui/footer"
import { CartDrawer } from "@/components/ui/cart-drawer"

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
})

export const metadata: Metadata = {
  title: {
    default: "Iconiqstore - Fashion Forward",
    template: "%s | Iconiqstore",
  },
  description:
    "Discover the latest fashion trends at Iconiqstore. Shop women's, men's, and kids' clothing with fast shipping and easy returns.",
  keywords: ["fashion", "clothing", "style", "trendy", "online shopping"],
  authors: [{ name: "Iconiqstore" }],
  creator: "Iconiqstore",
  publisher: "Iconiqstore",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    title: "Iconiqstore - Fashion Forward",
    description: "Discover the latest fashion trends at Iconiqstore",
    siteName: "Iconiqstore",
  },
  twitter: {
    card: "summary_large_image",
    title: "Iconiqstore - Fashion Forward",
    description: "Discover the latest fashion trends at Iconiqstore",
    creator: "@iconiqstore",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={inter.variable} suppressHydrationWarning>
      <body className="font-sans antialiased">
        <Providers>
          <PromoBar message="FREE 1-DAY SHIPPING ON ORDERS OVER NAD 800 | Up to 50% OFF Sale Items" />
          <Header />
          <main className="min-h-screen">{children}</main>
          <Footer />
          <Toaster />
          <CartDrawer />
        </Providers>
      </body>
    </html>
  )
}
