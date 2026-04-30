import type { Metadata } from "next";
import {
  Cormorant_Garamond,
  IBM_Plex_Sans,
  JetBrains_Mono,
} from "next/font/google";
import "./globals.css";
import { SiteShell } from "@/components/layout/SiteShell";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-cormorant",
  weight: ["400", "500", "600", "700"],
});

const ibm = IBM_Plex_Sans({
  subsets: ["latin"],
  variable: "--font-ibm",
  weight: ["400", "500", "600"],
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: {
    default:
      "JLi Studio — Developer & Founder · Websites & AI tools built properly.",
    template: "%s — JLi Studio",
  },
  description:
    "Developer and founder building websites and AI tools for small businesses, creators, startups, cafés, barbershops, and anyone who wants to look sharp online. Fast turnaround. Fair pricing. Based in London, heading to Berlin.",
  openGraph: {
    title: "JLi Studio — Developer & Founder",
    description:
      "Websites and AI tools for scrappy brands and local businesses — built properly.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${cormorant.variable} ${ibm.variable} ${jetbrains.variable} antialiased`}
      >
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
