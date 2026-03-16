import type { Metadata } from "next";
import { JetBrains_Mono, Syne } from "next/font/google";
import "./globals.css";

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: ["300", "400", "500", "700"],
});

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["400", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Mohammed Imaduddin · Security Engineer",
  description:
    "Security Engineer & Software Developer. O-RAN SC, GSoC 2025, Open Source. Hyderabad, India.",
  openGraph: {
    title: "Mohammed Imaduddin",
    description: "Security Engineer · O-RAN SC · GSoC 2025",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${jetbrainsMono.variable} ${syne.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
