import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "./globals.css";
import Header from "@/components/Header";
import Footer from '@/components/Footer';

const siteDescription =
  '株式会社Locoは、サッカーの熱狂と記録を事業にする会社です。ユニフォームコレクションサービス「EKTORY」、チーム・選手記録サービス「FootChron」、メディア・イベント事業を展開しています。';

export const metadata: Metadata = {
  metadataBase: new URL('https://locofootball.com'),
  title: {
    default: '株式会社Loco | Football Lifeを、記録する。',
    template: '%s | 株式会社Loco',
  },
  description: siteDescription,
  openGraph: {
    type: 'website',
    locale: 'ja_JP',
    siteName: '株式会社Loco',
    title: '株式会社Loco | Football Lifeを、記録する。',
    description: siteDescription,
    images: [
      {
        url: '/hero-background.jpg',
        width: 1200,
        height: 630,
        alt: '株式会社Loco',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja" suppressHydrationWarning>
      <body
        className={`${GeistSans.variable} ${GeistMono.variable} antialiased flex flex-col min-h-screen`}
      >
        <Header />
        <main className="flex-grow">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
