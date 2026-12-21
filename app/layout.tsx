import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Alfio Acosta — Ideas que inspiran la acción política",
    template: "%s | Alfio Acosta"
  },
  description: "Ideas para entender el presente, intervenir en la realidad y construir el futuro. Sociólogo y politólogo.",
  icons: {
    icon: "/Flavicon.png",
    shortcut: "/Flavicon.png",
    apple: "/Flavicon.png",
  },
  openGraph: {
    title: "Alfio Acosta — Ideas que inspiran la acción política",
    description: "Ideas para entender el presente, intervenir en la realidad y construir el futuro. Sociólogo y politólogo.",
    type: "website",
    locale: "es_AR",
    siteName: "Alfio Acosta",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es-AR"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
