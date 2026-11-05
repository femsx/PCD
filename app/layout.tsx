import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import LayoutWrapper from "@/components/LayoutWrapper";
import { getSiteSettings } from "@/sanity/lib/client";

export const revalidate = 60; // Keep global settings (e.g. WhatsApp number) fresh

const creatoFont = localFont({
  src: [
    {
      path: "../public/fonts/CreatoDisplay-Regular.otf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../public/fonts/CreatoDisplay-Medium.otf",
      weight: "500",
      style: "normal",
    },
    {
      path: "../public/fonts/CreatoDisplay-Bold.otf",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-creato",
});

// Set NEXT_PUBLIC_SITE_URL (e.g. https://yourdomain.com) in your hosting environment.
const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

const SITE_NAME = "PCD (Purpose and Career Definition)";
const SITE_DESCRIPTION =
  "A faith-based programme for young people integrating spiritual identity with practical career and life planning.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_NAME,
    template: "%s | PCD",
  },
  description: SITE_DESCRIPTION,
  keywords: [
    "PCD",
    "Purpose and Career Definition",
    "Blueprint Series",
    "faith and career",
    "Christian mentorship",
    "youth purpose",
    "PCD 2.0",
  ],
  applicationName: "PCD",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    title: SITE_NAME,
    description: SITE_DESCRIPTION,
    url: "/",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_NAME,
    description: SITE_DESCRIPTION,
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const settings = await getSiteSettings();

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body className={`${creatoFont.variable} font-creato bg-pcd-purple-dark text-white antialiased`}>
        <LayoutWrapper whatsappNumber={settings.whatsappNumber}>
          {children}
        </LayoutWrapper>
      </body>
    </html>
  );
}
