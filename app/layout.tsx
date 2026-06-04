import type { Metadata } from "next";
import "./globals.css";
import CursorFollower from "@/components/CursorFollower";

export const metadata: Metadata = {
  title: "Aura Studio | Minimalist Architecture & Interior Design",
  description:
    "Aura Studio is a Buenos Aires-based architecture and interior design practice dedicated to crafting spaces of enduring quality — where material honesty, structural clarity, and the quality of light shape environments of lasting significance.",
  keywords: [
    "architecture studio Buenos Aires",
    "minimalist architecture",
    "luxury interior design",
    "residential architecture Argentina",
    "high-end architectural design",
    "contemporary architecture",
    "Aura Studio",
  ],
  authors: [{ name: "Aura Studio" }],
  openGraph: {
    title: "Aura Studio | Minimalist Architecture & Interior Design",
    description:
      "Architecture and interior design of enduring quality, built on restraint and precision.",
    type: "website",
    locale: "en_US",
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
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col overflow-x-hidden bg-stone-50 text-stone-900">
        <CursorFollower />
        {children}
      </body>
    </html>
  );
}
