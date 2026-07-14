import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://anvarisametdinov.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Anvar Isametdinov — AI & Machine Learning",
    template: "%s — Anvar Isametdinov",
  },
  description:
    "Anvar Isametdinov is an AI & Machine Learning student from Tashkent, Uzbekistan, building software and research projects that solve meaningful global problems.",
  keywords: [
    "Anvar Isametdinov",
    "AI",
    "Machine Learning",
    "Software Engineer",
    "Uzbekistan",
    "Portfolio",
    "Student Researcher",
  ],
  authors: [{ name: "Anvar Isametdinov" }],
  creator: "Anvar Isametdinov",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    title: "Anvar Isametdinov — AI & Machine Learning",
    description:
      "Building AI that changes the future — projects, research, and experience from an AI/ML student in Tashkent, Uzbekistan.",
    siteName: "Anvar Isametdinov",
  },
  twitter: {
    card: "summary_large_image",
    title: "Anvar Isametdinov — AI & Machine Learning",
    description:
      "Building AI that changes the future — projects, research, and experience from an AI/ML student in Tashkent, Uzbekistan.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#09090b",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`dark ${inter.variable}`} suppressHydrationWarning>
      <body className="antialiased">{children}</body>
    </html>
  );
}
