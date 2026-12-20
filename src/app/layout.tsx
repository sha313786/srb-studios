import type { Metadata, Viewport } from "next";
import { Outfit, Geist_Mono } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-outfit",
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-geist-mono",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#060607",
  colorScheme: "dark",
};

export const metadata: Metadata = {
  title: "SRB STUDIO — Web Architecture & Digital Systems",
  description:
    "We design and engineer bespoke, ultra-fast websites, corporate engineering portals, SaaS platforms, and automation tools. Clean code, sub-second speed, and full ownership.",
  metadataBase: new URL("https://sha313786.github.io/"),
  openGraph: {
    title: "SRB STUDIO — Web Architecture & Digital Systems",
    description:
      "Bespoke websites, full-stack web applications, and custom automation tools built to perform.",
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
    locale: "en_IN",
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
    <html
      lang="en"
      className={`${outfit.variable} ${geistMono.variable} dark`}
    >
      <body className="bg-void text-paper antialiased selection:bg-signal selection:text-void min-h-screen flex flex-col">
        {children}
      </body>
    </html>
  );
}
