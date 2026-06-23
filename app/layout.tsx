import type { Metadata, Viewport } from "next";
import Script from "next/script";
import type { ReactNode } from "react";
import { Toaster } from "sonner";

import { ThemeProvider } from "@/components/theme-provider";
import "./globals.css";

const siteUrl = "https://pixelshrink.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "PixelShrink - Private Browser Image Compression",
    template: "%s | PixelShrink"
  },
  description:
    "Compress PNG, JPEG, WEBP, and AVIF images instantly in your browser. PixelShrink never uploads your files.",
  keywords: [
    "image compression",
    "client side image compressor",
    "private image compressor",
    "PNG compressor",
    "JPEG compressor",
    "WEBP compressor"
  ],
  alternates: {
    canonical: "/"
  },
  openGraph: {
    title: "PixelShrink",
    description: "Compress images instantly. 100% private. Everything happens in your browser.",
    url: siteUrl,
    siteName: "PixelShrink",
    type: "website",
    images: [{ url: "/og-image.svg", width: 1200, height: 630, alt: "PixelShrink app preview" }]
  },
  twitter: {
    card: "summary_large_image",
    title: "PixelShrink",
    description: "A premium private image compressor built for modern teams.",
    images: ["/og-image.svg"]
  },
  applicationName: "PixelShrink",
  authors: [{ name: "Vaibhav Bariyar" }],
  creator: "Vaibhav Bariyar",
  publisher: "Vaibhav Bariyar",
  robots: {
    index: true,
    follow: true
  },
  manifest: "/manifest.json"
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f8fafc" },
    { media: "(prefers-color-scheme: dark)", color: "#070b14" }
  ]
};

export default function RootLayout({ children }: { children: ReactNode }) {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "PixelShrink",
    applicationCategory: "MultimediaApplication",
    operatingSystem: "Any modern browser",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    description: metadata.description
  };

  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen font-sans">
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          {children}
          <Toaster richColors closeButton position="bottom-right" toastOptions={{ duration: 3200 }} />
        </ThemeProvider>
        <Script
          id="pixelshrink-structured-data"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </body>
    </html>
  );
}
