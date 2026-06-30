import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';

const geistSans = Geist({ subsets: ['latin'], variable: '--font-geist-sans' });
const geistMono = Geist_Mono({ subsets: ['latin'], variable: '--font-geist-mono' });

export const metadata: Metadata = {
  title: 'Uraiz Ali | AI Systems Architect & CTO at Typin',
  description: 'Professional portfolio of Uraiz Ali, CTO at Typin and Lead Engineer at Turing, focused on Agentic AI, multi-agent systems, WhatsApp automation, AI evaluations, and enterprise automation.',
  metadataBase: new URL('https://uraizali.com'),
  openGraph: {
    title: 'Uraiz Ali | AI Systems Architect & CTO at Typin',
    description: 'CTO at Typin and Lead Engineer at Turing. Building production-grade Agentic AI, multi-agent systems, WhatsApp automation, and enterprise AI solutions.',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
