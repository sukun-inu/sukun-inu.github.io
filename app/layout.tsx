import './globals.css';
import type { Metadata } from 'next';
import { Navbar, Footer } from '@/components/site';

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
    <html lang="ja">
      <body className="min-h-screen bg-base-200 font-sans text-base-content antialiased">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
