import type { Metadata } from "next";
import { Bebas_Neue, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const bebasNeue = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-bebas",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: "PES 6 Arena 2 — Camino al $1.000.000 | ValenFulvo",
  description:
    "Torneo anual de PES 6 por $1.000.000 organizado por ValenFulvo. Jugá los microtorneos semanales por $100.000, sumá puntos en la tabla y clasificá entre los 16 mejores a la Gran Final de Noviembre 2027 en el Microestadio de Garín.",
  icons: {
    icon: "/logofondonegro.png",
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
      className={`${bebasNeue.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
