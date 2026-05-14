import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Automance — Automatisation pour les métiers spécialisés",
  description:
    "Automance conçoit des systèmes d'automatisation sur mesure pour les entreprises de métiers spécialisés et de services à domicile.",
  metadataBase: new URL("https://automance.fr"),
  openGraph: {
    title: "Automance — Votre entreprise tourne. Même sans vous.",
    description:
      "Systèmes d'automatisation sur mesure pour les entreprises de métiers spécialisés et services à domicile.",
    type: "website",
    locale: "fr_FR",
  },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr" className={inter.variable}>
      <body className="min-h-screen bg-background text-foreground antialiased">
        {children}
      </body>
    </html>
  );
}
