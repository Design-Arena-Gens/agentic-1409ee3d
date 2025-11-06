import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { NavBar } from "@/components/NavBar";
import { Footer } from "@/components/Footer";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Future Vision | Gaming Zone Sanjay Place, Agra",
  description:
    "Future Vision is Uttar Pradesh?s most advanced gaming zone in Sanjay Place, Agra. VR, AR, PS5, XBOX, PC, Meta gaming, tournaments, and gear shop.",
  metadataBase: new URL("https://agentic-1409ee3d.vercel.app"),
  openGraph: {
    title: "Future Vision | Gaming Zone Agra",
    description:
      "VR, AR, PS5, XBOX, PC & Meta gaming. Book hourly sessions, shop accessories.",
    url: "https://agentic-1409ee3d.vercel.app",
    siteName: "Future Vision",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased bg-dark-bg text-white`}>
        <NavBar />
        {children}
        <WhatsAppFloat />
        <Footer />
      </body>
    </html>
  );
}
