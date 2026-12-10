import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Hendra Siswanto | Full-Stack & Frontend Developer",
    template: "%s | Hendra Siswanto",
  },
  description:
    "Developer focused on building clean, responsive, and user-friendly web applications using React, Next.js, and Spring Boot.",
  metadataBase: new URL("https://vercel.app"),
  openGraph: {
    title: "Hendra Siswanto | Full-Stack & Frontend Developer",
    description:
      "Portfolio showcasing full-stack and frontend projects built with React, Next.js, TypeScript, and Java Spring Boot.",
    url: "https://vercel.app",
    siteName: "Hendra Portfolio",
    images: [
      {
        url: "/images/og-image.png",
        width: 1200,
        height: 630,
        alt: "Hendra Siswanto Portfolio",
      },
    ],
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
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
        className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen flex flex-col bg-slate-900 text-slate-100 selection:bg-indigo-500/30 selection:text-indigo-200`}
      >
        <Navbar />
        <div className="flex-1">{children}</div>
        <Footer />
      </body>
    </html>
  );
}
