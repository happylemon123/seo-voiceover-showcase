import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Vocalize AI | Professional Text to Speech Generator",
    template: "%s | Vocalize AI"
  },
  description: "Transform your text into lifelike speech with our advanced AI engine. Perfect for content creators, marketers, and developers. Try it free today.",
  keywords: ["AI voice generator", "text to speech", "TTS", "voice cloning", "AI audio"],
  openGraph: {
    title: "Vocalize AI | Professional Text to Speech Generator",
    description: "Transform your text into lifelike speech with our advanced AI engine.",
    type: "website",
    locale: "en_US",
    siteName: "Vocalize AI",
  },
  twitter: {
    card: "summary_large_image",
    title: "Vocalize AI",
    description: "Professional AI Voice Generator",
  }
};

import SchemaMarkup from "@/components/SchemaMarkup";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const schemaData = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "name": "Vocalize AI",
    "applicationCategory": "MultimediaApplication",
    "operatingSystem": "Web",
    "offers": {
      "@type": "Offer",
      "price": "0",
      "priceCurrency": "USD"
    }
  };

  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        <SchemaMarkup data={schemaData} />
        {children}
      </body>
    </html>
  );
}
