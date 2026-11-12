import type { Metadata } from "next";
import { Inter, Space_Grotesk, Space_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const spaceMono = Space_Mono({
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--font-space-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "SRB STUDIO — High-Performance Web Architecture & Motion",
  description:
    "We design and engineer bespoke, ultra-fast websites, full-stack applications, and custom automation tools. Sub-second load times and zero bloat.",
  metadataBase: new URL("https://sha313786.github.io/"),
  openGraph: {
    title: "SRB STUDIO — High-Impact Web Architecture & Motion",
    description: "High-performance websites, full-stack web applications, and custom automation tools built to scale.",
    url: "https://sha313786.github.io/",
    siteName: "SRB Studio",
    images: [
      {
        url: "/assets/images/srb-studio-poster.jpg",
        width: 1200,
        height: 630,
        alt: "SRB Studio",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  icons: {
    icon: "/assets/images/logo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable} ${spaceMono.variable}`}>
      <body className="bg-obsidian-950 text-neutral-200 antialiased selection:bg-gold selection:text-black min-h-screen flex flex-col">
        {children}
      </body>
    </html>
  );
}
