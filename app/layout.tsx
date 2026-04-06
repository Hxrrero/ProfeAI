import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "ProfeAI — Materiales educativos para maestros en segundos",
  description:
    "Genera fichas, actividades, programaciones y rúbricas adaptadas a tu comunidad autónoma, curso y asignatura con inteligencia artificial. Para maestros de primaria.",
  keywords: ["maestros", "primaria", "fichas educativas", "programación didáctica", "NEE", "inteligencia artificial"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
