import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "UrbanScore — Análise Inteligente de Localização",
  description:
    "Descubra o potencial de qualquer endereço no Brasil. Análise de concorrência, segurança, potencial comercial e valorização imobiliária com inteligência de dados.",
  keywords: [
    "análise de localização",
    "score de bairro",
    "potencial comercial",
    "segurança do bairro",
    "valorização imobiliária",
    "abrir negócio",
    "placer.ai brasil",
  ],
  openGraph: {
    title: "UrbanScore — Análise Inteligente de Localização",
    description:
      "Descubra o potencial de qualquer endereço no Brasil com inteligência de dados.",
    type: "website",
    locale: "pt_BR",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col font-sans">{children}</body>
    </html>
  );
}
