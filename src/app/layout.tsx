import type { Metadata } from "next";
import { Cormorant_Garamond, Hanken_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "./context/language-context";
import MuseumCursor from "./components/museum-cursor";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const hankenGrotesk = Hanken_Grotesk({
  variable: "--font-hanken-grotesk",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin", "greek"],
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL('https://pedrosantosdev.vercel.app'),
  title: {
    default: "Pedro Gabriel Santos | O Museu da Ágora — Portfólio 2026",
    template: "%s | Pedro Santos — O Museu da Ágora",
  },
  description: "Portfólio de Pedro Gabriel Santos: desenvolvedor front-end e full-stack em Pernambuco. Projetos apresentados como obras expostas sobre pedestais com Next.js, React 19, TypeScript e GSAP.",
  keywords: [
    "Pedro Santos",
    "Pedro Gabriel Dev",
    "Desenvolvedor Front-end",
    "Desenvolvedor Full-stack",
    "React 19",
    "Next.js App Router",
    "Tailwind CSS v4",
    "GSAP WebGL",
    "Recife Olinda Desenvolvedor",
    "Estágio Front-end",
    "Portfólio Museu da Ágora",
    "Web Vitals 100",
  ],
  authors: [{ name: "Pedro Gabriel Santos", url: "https://github.com/pedrosantosdev08" }],
  creator: "Pedro Gabriel Santos",
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "https://pedrosantosdev.vercel.app",
    title: "Pedro Gabriel Santos | O Museu da Ágora — Portfólio 2026",
    description: "Projetos de software expostos como peças de galeria sobre pedestais. Alta performance, arquitetura limpa e design sob medida.",
    siteName: "O Museu da Ágora",
  },
  twitter: {
    card: "summary_large_image",
    title: "Pedro Gabriel Santos | O Museu da Ágora",
    description: "Portfólio de desenvolvimento front-end & full-stack com Next.js e React 19.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Pedro Gabriel Santos",
    jobTitle: "Desenvolvedor Front-end & Full-stack",
    url: "https://pedrosantosdev.vercel.app",
    sameAs: [
      "https://github.com/pedrosantosdev08",
      "https://www.linkedin.com/in/pedrodevsantos/",
    ],
    address: {
      "@type": "PostalAddress",
      addressLocality: "Olinda",
      addressRegion: "PE",
      addressCountry: "BR",
    },
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "UNINASSAU - Centro Universitário Maurício de Nassau",
    },
    knowsAbout: [
      "React",
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Node.js",
      "GSAP",
      "Web Accessibility WCAG",
    ],
  };

  return (
    <html
      lang="pt-BR"
      className={`${cormorant.variable} ${hankenGrotesk.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-carvao-900 text-marmore-50 selection:bg-bronze-500 selection:text-carvao-900">
        <a
          href="#conteudo-principal"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-bronze-500 focus:text-carvao-900 focus:font-jetbrains focus:text-xs focus:uppercase focus:outline-none"
        >
          Saltar para o conteúdo principal
        </a>
        <LanguageProvider>
          <MuseumCursor />
          {children}
        </LanguageProvider>
      </body>
    </html>
  );
}
