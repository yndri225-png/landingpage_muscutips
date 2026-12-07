import type { Metadata } from "next";
import { Space_Grotesk } from "next/font/google";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { MotionProvider } from "@/components/MotionProvider";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://eclore-coaching.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "MUSCUTIPS — Awa, Coach de vie certifiée à Abidjan",
    template: "%s | MUSCUTIPS — Awa",
  },
  description:
    "Accompagnement individuel en coaching de vie à Abidjan et en visio pour les francophones (Côte d'Ivoire, France, Canada). Réservez votre appel découverte offert.",
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: siteUrl,
    siteName: "MUSCUTIPS — Awa Coaching",
    title: "MUSCUTIPS — Awa, Coach de vie certifiée à Abidjan",
    description:
      "Retrouvez clarté, équilibre et confiance. Séances en présentiel à Abidjan et en visioconférence.",
    images: [
      {
        url: "/images/bg-accueil.jpg",
        width: 1200,
        height: 800,
        alt: "MUSCUTIPS — Coaching de vie et bien-être avec Awa",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "MUSCUTIPS — Awa, Coach de vie certifiée à Abidjan",
    description:
      "Accompagnement en coaching de vie à Abidjan et en visio (Côte d'Ivoire, France, Canada).",
    images: ["/images/bg-accueil.jpg"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const localBusinessJsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: "MUSCUTIPS — Awa Coaching",
    description:
      "Coach de vie certifiée à Abidjan. Accompagnement en présentiel et en visioconférence (Côte d'Ivoire, France, Canada).",
    url: siteUrl,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Abidjan",
      addressCountry: "CI",
    },
    areaServed: ["Côte d'Ivoire", "France", "Canada"],
  };

  return (
    <html
      lang="fr"
      className={`${spaceGrotesk.variable} h-full overflow-x-clip antialiased`}
    >
      <body className="flex min-h-full flex-col overflow-x-clip bg-black font-sans text-white">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusinessJsonLd),
          }}
        />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-[#4a53ff] focus:px-5 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-white focus:outline-none"
        >
          Aller au contenu principal
        </a>
        <MotionProvider>
          <Header />
          <div id="main-content" className="flex-1 overflow-x-clip">
            {children}
          </div>
          <Footer />
        </MotionProvider>
      </body>
    </html>
  );
}
