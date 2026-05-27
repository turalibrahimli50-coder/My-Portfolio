import type { Metadata } from "next";
import "./globals.css";
import { Sora } from "next/font/google";
export const metadata: Metadata = {
  title: {
    default: "Tural Ibrahimli — Freelance Front-End Developer",
    template: "%s | Tural Ibrahimli",
  },
  description:
    "Freelance Front-End Developer specializing in modern, responsive user interfaces with React, Next.js, and TypeScript.",
  keywords: [
    "Front-End Developer",
    "Freelance",
    "React",
    "Next.js",
    "TypeScript",
    "Tailwind CSS",
    "Web Developer",
  ],
  authors: [{ name: "Tural Ibrahimli" }],
  creator: "Tural Ibrahimli",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: process.env.NEXT_PUBLIC_SITE_URL ?? "/",
    title: "Tural Ibrahimli — Freelance Front-End Developer",
    description:
      "Freelance Front-End Developer specializing in modern, responsive user interfaces.",
    siteName: "Tural Ibrahimli Portfolio",
    images: [
      {
        url: "/myphoto2.jpeg",
        width: 1200,
        height: 630,
        alt: "Tural Ibrahimli — Freelance Front-End Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Tural Ibrahimli — Freelance Front-End Developer",
    description:
      "Freelance Front-End Developer specializing in modern, responsive user interfaces.",
    images: ["/myphoto2.jpeg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};
const sora = Sora({
  subsets: ["latin"],
  variable: "--font-sora",
  weight: ["300", "400", "500", "600", "700"],
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${sora.variable} ${sora.className}`}>{children}</body>
    </html>
  );
}