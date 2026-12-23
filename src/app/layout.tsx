
import type { Metadata } from "next";
import {
  Syne,
  Manrope,
  JetBrains_Mono, Geist } from "next/font/google";

import "./globals.css";
import { cn } from "@/lib/utils";

import "@designcodeio/threeui/style.css";
import "../components/preloader/preloader.css";
import PortfolioGate from "@/components/preloader/PortfolioGate";

const geist = Geist({subsets:['latin'],variable:'--font-sans'});

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-syne",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Shahariar Hossen | AI & Software Developer",
  description:
    "Personal portfolio of Shahariar Hossen — exploring AI, software development, and creative digital experiences.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={cn("font-sans", geist.variable)}>
      <body
        className={`
          ${syne.variable}
          ${manrope.variable}
          ${jetbrains.variable}
        `}
      >
        <PortfolioGate>
          {children}
        </PortfolioGate>
      </body>
    </html>
  );
}
