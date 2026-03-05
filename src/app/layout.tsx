import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "0xshakib0x04 | Security Researcher & Bug Bounty Hunter",

  description:
    "Portfolio of 0xshakib0x04 — Security Researcher and Bug Bounty Hunter specializing in website security testing, web application security, mobile application security, API security testing, and network security testing.",

  keywords: [
    "0xshakib0x04",
    "Security Researcher",
    "Bug Bounty Hunter",
    "Cybersecurity",
    "Web Security",
    "API Security",
    "Network Security",
    "Ethical Hacker",
  ],

  authors: [
    { name: "0xshakib0x04" },
  ],

  creator: "0xshakib0x04",

  openGraph: {
    title: "0xshakib0x04 | Security Researcher",
    description:
      "Security researcher and bug bounty hunter specializing in web, mobile, API, and network security testing.",
    url: "https://www.linkedin.com/in/0xshakib0x04",
    siteName: "0xshakib0x04 Portfolio",
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        {children}
      </body>
    </html>
  );
}