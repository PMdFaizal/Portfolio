import './globals.css';
import dynamic from 'next/dynamic';
import ScrollEffects from '@/components/ScrollEffects';
import SmoothScroll from '@/components/SmoothScroll';
import ScrollAnimations from '@/components/ScrollAnimations';
import { Inter, Space_Grotesk } from 'next/font/google';

const Background3D = dynamic(() => import('@/components/Background3D'), { ssr: false });

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-space',
});

export const metadata = {
  title: 'Faizal — Portfolio',
  description: 'B.Tech CSE at SRM University Amaravati. Aspiring Data Scientist.',
  openGraph: {
    title: 'Faizal — Portfolio',
    description: 'B.Tech Computer Science & Engineering · SRM University Amaravati · 2026',
    type: 'website',
  },
};

export const viewport = {
  themeColor: '#0a0a0b',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://cdn.simpleicons.org" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://cdn.simpleicons.org" />
      </head>
      <body className={`font-sans min-h-screen ${inter.variable} ${spaceGrotesk.variable}`}>
        <Background3D />
        <div className="bg-aurora-overlay" aria-hidden="true" />
        <div className="grain-overlay" aria-hidden="true" />
        <div className="bg-vignette-overlay" aria-hidden="true" />
        <SmoothScroll />
        <ScrollAnimations />
        <ScrollEffects />
        {children}
      </body>
    </html>
  );
}
