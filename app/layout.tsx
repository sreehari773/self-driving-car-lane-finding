import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import "./globals.css";
import LenisProvider from "@/components/LenisProvider";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "SYNQUE — Be your own celebrity.",
  description:
    "A stylist who knows you. A wardrobe that never repeats. Founding memberships launching soon in Mumbai.",
  openGraph: {
    title: "SYNQUE — Be your own celebrity.",
    description: "A stylist who knows you. A wardrobe that never repeats.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${inter.variable}`}
    >
      <body className="bg-obsidian text-ivory antialiased">
        <LenisProvider>{children}</LenisProvider>
      </body>
    </html>
  );
}
