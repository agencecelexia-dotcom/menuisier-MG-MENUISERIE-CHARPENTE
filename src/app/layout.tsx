import type { Metadata } from "next";
import { cormorant, inter } from "./fonts";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { JsonLd } from "@/components/seo/JsonLd";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "MG Menuiserie Charpente — Menuisier Charpentier en Finistère",
    template: "%s | MG Menuiserie Charpente",
  },
  description:
    "Michel Gourul, menuisier charpentier artisan à Trégunc, Finistère. Menuiserie sur mesure, charpente, escaliers, agencements et terrasses bois. Devis gratuit.",
  keywords: [
    "menuisier",
    "charpentier",
    "menuiserie",
    "charpente",
    "Finistère",
    "Bretagne",
    "sur mesure",
    "artisan",
    "escalier",
    "agencement",
    "terrasse bois",
    "Trégunc",
    "Concarneau",
    "Quimper",
    "29910",
    "Michel Gourul",
    "MG Menuiserie",
  ],
  authors: [{ name: "MG Menuiserie Charpente" }],
  creator: "Agence Celexia",
  metadataBase: new URL("https://mgmenuiserie.fr"),
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: "https://mgmenuiserie.fr",
    siteName: "MG Menuiserie Charpente",
    title: "MG Menuiserie Charpente — Menuisier Charpentier en Finistère",
    description:
      "Menuiserie et charpente artisanales. Escaliers, agencements, terrasses bois sur mesure en Finistère.",
  },
  twitter: {
    card: "summary_large_image",
    title: "MG Menuiserie Charpente — Menuisier Finistère",
    description:
      "Menuiserie et charpente artisanales en Bretagne. Michel Gourul, artisan à Trégunc.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body
        className={`${cormorant.variable} ${inter.variable} antialiased`}
      >
        <JsonLd />
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
