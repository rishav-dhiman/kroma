import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import "@fontsource-variable/dm-sans";
import "@fontsource-variable/geist-mono";
import "./globals.css";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://kroma-frame-studio.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Kroma — Screenshot & Code Frame Studio",
  description:
    "Everything you need, right in your browser. Wrap screenshots and syntax-highlighted code snippets in polished, shareable frames with zero sign-up.",
  authors: [{ name: "Rishav Dhiman", url: "https://imrishav.in" }],
  creator: "Rishav Dhiman",

  alternates: {
    canonical: "/",
  },
  verification: {
    google: "ssuxHxsTdkt_gKJ47vIW_BrPthQHkVW74MfV67mF-l4",
  },
  icons: {
    icon: "/icon.svg",
    shortcut: "/icon.svg",
    apple: "/icon.svg",
  },
  openGraph: {
    title: "Kroma — Screenshot & Code Frame Studio",
    description:
      "Wrap screenshots and code snippets in polished frames directly in your browser. No sign-up, no install.",
    url: siteUrl,
    siteName: "Kroma",
    type: "website",
    images: [
      {
        url: "/og-card.webp",
        width: 1200,
        height: 630,
        alt: "Kroma — Screenshot & Code Frame Studio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Kroma — Screenshot & Code Frame Studio",
    description:
      "Wrap screenshots and code snippets in polished frames directly in your browser.",
    images: ["/og-card.webp"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        suppressHydrationWarning
        className="antialiased bg-[#FAFAFB] text-zinc-950"
      >
        {children}
        <Analytics />
      </body>
    </html>
  );
}
