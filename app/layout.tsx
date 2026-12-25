import type { Metadata } from "next";
import "./globals.css";
import CRTShell from "@/components/CRTShell";
import SmoothScroll from "@/components/SmoothScroll";

export const metadata: Metadata = {
  title: "Mohit Nagarkar — Nostalgia Computer",
  description:
    "Full-stack & AI engineer in Pune. Interfaces, systems and intelligence built end to end — on a retro CRT desktop.",
  openGraph: {
    title: "Mohit Nagarkar — Nostalgia Computer",
    description: "Interfaces, systems and intelligence, built end to end.",
    type: "website",
  },
  icons: {
    icon: "/favicon.svg",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <link rel="preload" href="/fonts/WebPlus_IBM_VGA_8x16.woff" as="font" type="font/woff" crossOrigin="anonymous" />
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
