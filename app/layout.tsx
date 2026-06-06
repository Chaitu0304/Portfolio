import type { Metadata } from "next";
import { Space_Grotesk, Inter } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Chaitanya Alubilli | Principal Engineer & Tech Lead",
  description: "Portfolio of Chaitanya Alubilli - Principal Engineer and Tech Lead specializing in distributed systems, high-concurrency architectures, and premium web application design.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${inter.variable} scroll-smooth`}>
      <body className="bg-brand-white text-brand-black antialiased selection:bg-brand-red selection:text-brand-white">
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
