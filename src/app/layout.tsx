import type { Metadata } from 'next';
import { Analytics } from '@vercel/analytics/next';
import '@fontsource-variable/dm-sans';
import '@fontsource-variable/geist-mono';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://kroma-frame-studio.vercel.app'),
  title: 'Kroma — Screenshot & Code Frame Studio',
  description:
    'Everything you need, right in your browser. Wrap screenshots and syntax-highlighted code snippets in polished, shareable frames with zero sign-up.',
  icons: {
    icon: '/icon.svg',
    shortcut: '/icon.svg',
    apple: '/icon.svg',
  },
  openGraph: {
    title: 'Kroma — Screenshot & Code Frame Studio',
    description:
      'Wrap screenshots and code snippets in polished frames directly in your browser. No sign-up, no install.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Kroma — Screenshot & Code Frame Studio',
    description:
      'Wrap screenshots and code snippets in polished frames directly in your browser.',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body suppressHydrationWarning className="antialiased bg-[#FAFAFB] text-zinc-950">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
