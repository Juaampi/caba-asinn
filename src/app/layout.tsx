import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";

const display = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const sans = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Cabanas Inn | Reservas termales en Termas de Rio Hondo",
    template: "%s | Cabanas Inn",
  },
  description:
    "Plataforma de reservas para un complejo boutique de cabanas y aparts termales en Termas de Rio Hondo.",
  openGraph: {
    title: "Cabanas Inn",
    description:
      "Naturaleza, aguas termales, descanso y reservas online en una experiencia boutique.",
    url: "https://cabanas-inn.example.com",
    siteName: "Cabanas Inn",
    locale: "es_AR",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${display.variable} ${sans.variable}`}>
      <body>{children}</body>
    </html>
  );
}
