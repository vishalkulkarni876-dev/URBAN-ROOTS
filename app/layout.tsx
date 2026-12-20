import type { Metadata } from 'next';
import './globals.css';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { ExecutiveChatbot } from '@/components/ExecutiveChatbot';

export const metadata: Metadata = {
  title: 'VISHAL K K SAGAR — MBA Portfolio & Executive Communication Journey',
  description:
    'Official MBA Portfolio & Business Communication (SB5111) showcase for VISHAL K K SAGAR, Semester 1 MBA. Featuring executive presence, assignments, leadership learnings, and curated talks.',
  openGraph: {
    title: 'VISHAL K K SAGAR — MBA Portfolio & Executive Communication Journey',
    description:
      'Official MBA Portfolio & Business Communication (SB5111) showcase for VISHAL K K SAGAR, Semester 1 MBA. Featuring executive presence, assignments, leadership learnings, and curated talks.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'VISHAL K K SAGAR — MBA Portfolio & Executive Communication Journey',
    description:
      'Official MBA Portfolio & Business Communication (SB5111) showcase for VISHAL K K SAGAR, Semester 1 MBA.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="h-full bg-[#FAF8F4]">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600&family=Newsreader:ital,opsz,wght@0,6..72,400;0,6..72,500;0,6..72,600;0,6..72,700;1,6..72,400;1,6..72,500&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body
        suppressHydrationWarning
        className="flex min-h-screen flex-col bg-[#FAF8F4] text-[#14191F] font-sans antialiased"
      >
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <ExecutiveChatbot />
      </body>
    </html>
  );
}
