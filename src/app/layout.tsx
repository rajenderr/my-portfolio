
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Drupal Technical Lead | Solution Architect Portfolio",
  description:
    "Explore my professional portfolio covering Drupal engineering, solution architecture, headless applications, React, Next.js, AWS and cloud solutions.",
  keywords: [
    "Drupal Technical Lead",
    "Solution Architect",
    "Drupal Developer",
    "Headless Drupal",
    "Drupal 11",
    "React",
    "Next.js",
    "AWS",
    "Cloud Solutions",
  ],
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
