import type { Metadata } from "next";
import { Newsreader, Instrument_Sans } from "next/font/google";
import "./globals.css";

const newsreader = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin"],
  style: ["normal", "italic"],
  weight: ["300", "400", "500", "600"],
});

const instrumentSans = Instrument_Sans({
  variable: "--font-instrument-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Reclaim — On vous rend votre temps",
  description:
    "Reclaim automatise votre travail — de la gestion du CRM et des relances clients jusqu'à l'extraction de données PDF et vos processus financiers les plus complexes.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={`${newsreader.variable} ${instrumentSans.variable}`}>
      <body className="bg-[#14304d] text-[#efe7d6] antialiased">{children}</body>
    </html>
  );
}
