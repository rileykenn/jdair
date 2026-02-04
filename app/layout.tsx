import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "JDAir | Premium Electrical & Air Conditioning",
  description: "High-end residential and commercial infrastructure experts serving Shoalhaven, Illawarra, and Southern Highlands.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${outfit.variable} antialiased bg-brand-navy text-white selection:bg-brand-orange selection:text-white`}
      >
        {children}
      </body>
    </html>
  );
}
