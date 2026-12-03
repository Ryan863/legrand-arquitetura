import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import { BRAND, SITE_URL } from "@/data/legrand";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-cormorant",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
  variable: "--font-jakarta",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title:
    "Legrand Arquitetura | Arquitetura Contemporânea, Interiores e Obras em Joinville - SC",
  description:
    "Escritório de arquitetura contemporânea, design de interiores e gerenciamento de obras em Joinville - SC. Mais de 30 projetos catalogados, atendimento presencial e online.",
  keywords: [
    "Legrand Arquitetura",
    "arquiteto em Joinville",
    "arquitetura contemporânea Joinville",
    "design de interiores Joinville",
    "gerenciamento de obras Joinville",
    "projetos residenciais Alphaville Joinville",
    "reforma de fachadas Joinville",
  ],
  openGraph: {
    title: "Legrand Arquitetura | Arquitetura Contemporânea em Joinville - SC",
    description:
      "Projetos residenciais, comerciais, interiores e gestão de obras com linhas atemporais, iluminação natural e atenção rigorosa aos detalhes.",
    type: "website",
    locale: "pt_BR",
    siteName: BRAND.name,
    url: SITE_URL,
    images: [
      {
        url: "/images/hero-desktop.jpg",
        width: 1600,
        height: 900,
        alt: "Legrand Arquitetura — Residência contemporânea em concreto aparente, madeira natural e vidro em Joinville - SC",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Legrand Arquitetura | Joinville - SC",
    description:
      "Arquitetura contemporânea, interiores e gerenciamento de obras com atendimento presencial e online.",
    images: ["/images/hero-desktop.jpg"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": ["ArchitecturalFirm", "LocalBusiness"],
  name: BRAND.name,
  description: BRAND.bio,
  url: SITE_URL,
  image: `${SITE_URL}/images/hero-desktop.jpg`,
  telephone: "+55-47-99745-4497",
  email: BRAND.email,
  priceRange: "$$$",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Al. Rolf Colin, 109 - Bairro América",
    addressLocality: "Joinville",
    addressRegion: "SC",
    postalCode: "89204-070",
    addressCountry: "BR",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: -26.2929,
    longitude: -48.8487,
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "08:00",
      closes: "18:00",
    },
  ],
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: BRAND.rating.numeric,
    reviewCount: BRAND.rating.count,
    bestRating: 5,
  },
  amenityFeature: [
    {
      "@type": "LocationFeatureSpecification",
      name: "Entrada e estacionamento acessíveis para cadeirantes",
      value: true,
    },
  ],
  sameAs: [
    BRAND.socials.instagramUrl,
    BRAND.socials.facebookUrl,
    BRAND.socials.homifyUrl,
    BRAND.socials.archtrendsUrl,
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${cormorant.variable} ${jakarta.variable}`}
    >
      <body className="bg-[#F7F6F2] text-[#141413] font-sans antialiased overflow-x-clip selection:bg-[#A67B5B]/25 selection:text-[#141413]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
