import type { Metadata } from "next";
import { Cormorant_Garamond, Jost } from "next/font/google";
import "./globals.css";

const display = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

const body = Jost({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Kasida AT — Hand-Embroidered Kashmiri Couture",
  description:
    "Kasida AT — luxe Tilla & Aari hand embroidery from Kashmir. Original designs by Ansuya Thakur. 64K+ followers on Instagram. Shipping across India.",
  keywords: [
    "Kasida AT",
    "Kashmiri embroidery",
    "Tilla work",
    "Aari work",
    "Kashmiri suits",
    "wedding lehenga",
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body className="font-body antialiased bg-ivory text-walnut">
        {children}
      </body>
    </html>
  );
}
