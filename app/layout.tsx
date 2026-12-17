import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Sora } from "next/font/google";
import Footer from "@/components/ui/Footer";
import FloatingWhatsApp from "@/components/ui/FloatingWhatsApp";
import Navbar from "@/components/ui/Navbar";
import JsonLd from "@/components/seo/JsonLd";
import { BRAND_NAME } from "@/lib/brand";
import { getMetadataBase } from "@/lib/seo";
import { getSiteUrl } from "@/lib/site";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next";

const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
  weight: ["400", "600", "700"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500"],
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  metadataBase: getMetadataBase(),
  title: {
    default: `${BRAND_NAME} | Precision Measurement & Performance Analytics`,
    template: `%s | ${BRAND_NAME}`,
  },
  description:
    "Precision measurement and performance analytics platform for shooting sports. Competition-grade shot detection, advanced analytics and instant feedback.",
  keywords: [
    "electronic targets",
    "electronic scoring targets",
    "shooting analytics",
    "precision measurement",
    "performance analytics",
    "electronic shooting targets",
    "shot detection",
    "Tech Aim",
  ],
  icons: {
    icon: [
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
  },
  openGraph: {
    type: "website",
    locale: "en_ZA",
    siteName: BRAND_NAME,
    images: [{ url: "/og-default.png", width: 512, height: 512, alt: BRAND_NAME }],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/og-default.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${sora.variable} ${inter.variable} ${jetbrains.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-brand-bg text-brand-text-body">
        <JsonLd
          data={[
            {
              "@context": "https://schema.org",
              "@type": "Organization",
              name: BRAND_NAME,
              url: getSiteUrl(),
              description:
                "Precision measurement and performance analytics platform for shooting sports.",
              areaServed: ["Africa", "Worldwide"],
            },
            {
              "@context": "https://schema.org",
              "@type": "WebSite",
              name: BRAND_NAME,
              url: getSiteUrl(),
              publisher: {
                "@type": "Organization",
                name: BRAND_NAME,
              },
            },
          ]}
        />
        <header>
          <Navbar />
        </header>
        {children}
        <Footer />
        <FloatingWhatsApp />
        <Analytics />
      </body>
    </html>
  );
}
