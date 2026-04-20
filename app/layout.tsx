import type { Metadata } from "next";
import { Archivo_Black, Work_Sans } from "next/font/google";
import "./globals.css";

const archivoBlack = Archivo_Black({
  weight: "400",
  variable: "--font-display",
  subsets: ["latin"],
  display: "swap",
});

const workSans = Work_Sans({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Angel's Touch Handyman Service — Merced's Fastest. Call by 5, Done by Dark.",
  description:
    "5-star handyman in Merced, CA. Angel answers within an hour — gas stove install, security cameras, data wiring, repairs. Fair upfront pricing. (209) 891-9898.",
  openGraph: {
    title: "Angel's Touch Handyman Service — Merced, CA",
    description: "Merced's fastest 5-star handyman. Callback in 1 hour, arrival in 2.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${archivoBlack.variable} ${workSans.variable} antialiased`}>
        <a href="#main" className="skip-link">Skip to main content</a>
        {children}
      </body>
    </html>
  );
}
