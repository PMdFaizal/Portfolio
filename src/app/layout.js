import './globals.css';
import '@/components/EnhancedAnimations.css';
import ScrollEffects from '@/components/ScrollEffects';
import SmoothScroll from '@/components/SmoothScroll';
import { SITE_PROFILE } from '@/data/portfolio';
import { LanguageProvider } from '@/components/LanguageContext';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://pmdfaizal.github.io/portfolio-F';
const metadataBase = (() => {
  try {
    return new URL(siteUrl);
  } catch {
    return undefined;
  }
})();

const personStructuredData = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: SITE_PROFILE.name,
  jobTitle: SITE_PROFILE.role,
  email: SITE_PROFILE.email,
  url: siteUrl,
  sameAs: [SITE_PROFILE.github, SITE_PROFILE.linkedin],
  alumniOf: SITE_PROFILE.university,
};

export const metadata = {
  ...(metadataBase ? { metadataBase } : {}),
  title: SITE_PROFILE.title,
  description: SITE_PROFILE.description,
  keywords: [
    'Faizal',
    'Portfolio',
    'Data Science',
    'AI',
    'Machine Learning',
    'Next.js',
    'Computer Science',
  ],
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: SITE_PROFILE.title,
    description: SITE_PROFILE.ogDescription,
    url: '/',
    siteName: SITE_PROFILE.name,
    type: 'website',
    images: [
      {
        url: '/assets/faizal-headshot.png',
        width: 1200,
        height: 1200,
        alt: 'Faizal',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE_PROFILE.title,
    description: SITE_PROFILE.ogDescription,
    images: ['/assets/faizal-headshot.png'],
  },
  robots: {
    index: true,
    follow: true,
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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personStructuredData) }}
        />
      </head>
      <body className="font-sans min-h-screen">
        <LanguageProvider>
          {/* Lightweight background layers for smoother scroll performance */}
          <div className="css-background" aria-hidden="true">
            <span className="orb orb-1" />
            <span className="orb orb-2" />
            <span className="orb orb-3" />
          </div>

          <div className="bg-grid-overlay" aria-hidden="true" />
          <div className="bg-aurora-overlay" aria-hidden="true" />
          <div className="bg-vignette-overlay" aria-hidden="true" />
          
          {/* Smooth Scroll & Animations */}
          <SmoothScroll />
          <ScrollEffects />
          
          {children}
        </LanguageProvider>
      </body>
    </html>
  );
}
