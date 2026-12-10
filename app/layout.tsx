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
    'VRChatのワールドを、人が入っても重くならない・壊れない状態に仕上げます。軽量化、Quest対応、仕掛けの不具合の調査、配信サーバー。'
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
