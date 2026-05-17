import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "MA Assessoria e Consultoria LTDA",
  description:
    "Soluções estratégicas em assessoria e consultoria empresarial. Transforme seus resultados com quem entende do negócio.",
  keywords: "assessoria, consultoria, gestão empresarial, prospecção, clientes",
  icons: {
    icon: [{ url: "/logo-ma.svg", type: "image/svg+xml" }],
    shortcut: "/logo-ma.svg",
    apple: "/logo-ma.svg",
  },
  openGraph: {
    title: "MA Assessoria e Consultoria LTDA",
    description: "Soluções estratégicas em assessoria e consultoria empresarial.",
    locale: "pt_BR",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
