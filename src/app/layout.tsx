
import type { Metadata } from "next";
import "./globals.css";

const siteUrl = "https://my-portfolio-xi-ruddy-84.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  title: {
    default: "Rajender Rajan | Drupal Technical Lead & Solution Architect",
    template: "%s | Rajender Rajan",
  },

  verification: {
    google: "8bHK2HJhR2VH-AUHriASquuwGt_eV5FDDCA0x5HJRN0",
  },
  
  description:
    "Rajender Rajan's professional portfolio showcasing 10+ years of experience in Drupal engineering, solution architecture, headless applications, React, Next.js, AWS and cloud solutions.",

  applicationName: "Rajender Rajan Portfolio",

  keywords: [
    "Rajender Rajan",
    "Drupal Technical Lead",
    "Solution Architect",
    "Drupal Developer",
    "Drupal 10",
    "Drupal 11",
    "Headless Drupal",
    "Drupal Architecture",
    "React",
    "Next.js",
    "AWS",
    "Cloud Solutions",
    "Technical Leadership",
  ],

  authors: [{ name: "Rajender Rajan" }],
  creator: "Rajender Rajan",
  publisher: "Rajender Rajan",

  alternates: {
    canonical: "/",
  },

  openGraph: {
    title: "Rajender Rajan | Drupal Technical Lead & Solution Architect",
    description:
      "Explore my portfolio covering enterprise Drupal, solution architecture, headless development, modern frontend technologies and cloud infrastructure.",
    url: siteUrl,
    siteName: "Rajender Rajan Portfolio",
    locale: "en_US",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Rajender Rajan | Drupal Technical Lead & Solution Architect",
    description:
      "Drupal Technical Lead | Solution Architect | Headless & Cloud Solutions. Explore my professional portfolio.",
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}
