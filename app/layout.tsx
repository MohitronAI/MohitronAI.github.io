import type { Metadata } from "next";
import "./globals.css";
import CRTShell from "@/components/CRTShell";
import SmoothScroll from "@/components/SmoothScroll";

export const metadata: Metadata = {
  title: "Mohit Nagarkar | AI/ML Engineer & Backend Developer",
  description:
    "Portfolio of Mohit Nagarkar — AI/ML and backend engineering, intelligent applications, software projects and technical work, on a retro CRT desktop.",
  openGraph: {
    title: "Mohit Nagarkar | AI/ML Engineer & Backend Developer",
    description:
      "Portfolio of Mohit Nagarkar — AI/ML and backend engineering, intelligent applications, software projects and technical work.",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Mohit Nagarkar | AI/ML Engineer & Backend Developer",
    description:
      "Portfolio of Mohit Nagarkar — AI/ML and backend engineering, intelligent applications, software projects and technical work.",
  },
  icons: {
    icon: "/favicon.svg",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <link rel="preload" href="/fonts/ibm-plex-mono-400.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
      </head>
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <SmoothScroll>
          <CRTShell>{children}</CRTShell>
        </SmoothScroll>
      </body>
    </html>
  );
}
