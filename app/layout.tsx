import type { Metadata } from "next";
import { Open_Sans, Saira, Bebas_Neue } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";

const body = Open_Sans({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-body",
  display: "swap",
});

const heading = Saira({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-heading",
  display: "swap",
});

const heroH1 = Bebas_Neue({
  subsets: ["latin", "latin-ext"],
  weight: ["400"],
  variable: "--font-hero-h1",
  display: "swap",
});

const brandFace = localFont({
  src: "./fonts/sergio-trendy-latin.woff2",
  variable: "--font-brand-face",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://labs.grolow.com"),
  title: {
    default: "Grolow Labs — Experimentos, juegos, demos y herramientas gratuitas",
    template: "%s · Grolow Labs",
  },
  description:
    "El laboratorio abierto de Grolow Studio: videojuegos jugables en el navegador, demos interactivas, prototipos y utilidades gratuitas.",
  openGraph: {
    title: "Grolow Labs — Experimentos, juegos, demos y herramientas gratuitas",
    description:
      "Prueba los juegos web, demos y herramientas experimentales creadas por Grolow Studio.",
    url: "https://labs.grolow.com",
    siteName: "Grolow Labs",
    locale: "es_DO",
    type: "website",
  },
  alternates: {
    canonical: "https://labs.grolow.com",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${body.variable} ${heading.variable} ${heroH1.variable} ${brandFace.variable}`}
    >
      <body className="antialiased bg-black text-[#eef3f2] selection:bg-[#bef264] selection:text-black">
        {children}
      </body>
    </html>
  );
}
