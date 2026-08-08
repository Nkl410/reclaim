import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Instrument_Sans } from "next/font/google";
import Footer from "@/components/footer";
import CookieBanner from "@/components/cookie-banner";
import "./globals.css";

const heading = Plus_Jakarta_Sans({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

const body = Instrument_Sans({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Reclaim · Solutions IA sur mesure, on vous rend votre temps",
  description:
    "Reclaim utilise l'intelligence artificielle pour automatiser vos tâches répétitives, de la relance client à l'extraction de documents, et vous rendre du temps chaque semaine.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={`${heading.variable} ${body.variable}`}>
      <body className="bg-[#14304d] text-[#efe7d6] antialiased">
        {children}
        <Footer />
        <CookieBanner />
      </body>
    </html>
  );
}
