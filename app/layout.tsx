import './globals.css';
import type { Metadata } from 'next';
import { Navbar, Footer, PrintPrep } from '@/components/site';
import { Geist } from "next/font/google";
import { cn } from "@/lib/utils";

const geist = Geist({ subsets: ["latin"], variable: "--font-geist" });

export const metadata: Metadata = {
  metadataBase: new URL('https://sukun-inu.github.io'),
  alternates: {
    canonical: '/'
  },
  title: {
    default: 'D01Y',
    template: '%s | D01Y'
  },
  description:
    'D01Yのポートフォリオ。VRChatのワールドとアバター用ギミックの制作、自宅のサーバー運用、現場の業務ツール。',
  openGraph: { type: 'website', siteName: 'D01Y', locale: 'ja_JP', images: [{ url: '/og.jpg', width: 1200, height: 630 }] },
  twitter: { card: 'summary_large_image', images: ['/og.jpg'] }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja" className={cn("font-sans", geist.variable)}>
      <body className="min-h-screen bg-background font-sans text-foreground antialiased">
        <PrintPrep />
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
