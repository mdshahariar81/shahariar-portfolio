
import type { Metadata } from "next";
import {
  Syne,
  Manrope,
  JetBrains_Mono,
} from "next/font/google";

import "./globals.css";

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
    <html lang="en">
      <body
        className={`
          ${syne.variable}
          ${manrope.variable}
          ${jetbrains.variable}
        `}
      >
        {children}
      </body>
    </html>
  );
}
