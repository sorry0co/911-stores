import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Providers } from '@/components/Providers';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

export const metadata: Metadata = {
  title: '911 Stores | Premium Football Jerseys & Accessories',
  description: 'Official football jerseys, socks, shorts, trousers & shoes. PV & Fan versions. Delivery to Kaduna & Abuja. Free delivery over ₦100k.',
  keywords: ['football jerseys', 'PV jersey', 'fan jersey', 'football accessories', 'Nigeria', 'Kaduna', 'Abuja'],
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#0a0a0a',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} antialiased`}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="bg-[#fafafa] text-[#0a0a0a] min-h-screen flex flex-col">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}