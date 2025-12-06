import type { Metadata } from 'next';
import { Inter, Cairo, Bebas_Neue } from 'next/font/google';
import './globals.css';

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const cairo = Cairo({ 
  subsets: ['arabic', 'latin'],
  variable: '--font-cairo',
  display: 'swap',
});

const bebasNeue = Bebas_Neue({ 
  weight: '400',
  subsets: ['latin'],
  variable: '--font-bebas',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: 'ركن المصارع - WrestlerCorner',
    template: '%s | ركن المصارع - WrestlerCorner',
  },
  description: 'متجر ركن المصارع - أفضل متجر لبيع منتجات المصارعة الحرة والملابس الرياضية في الإمارات والخليج',
  keywords: [
    'مصارعة حرة',
    'ملابس رياضية',
    'WWE',
    'AEW',
    'wrestling merchandise',
    'الإمارات',
    'الخليج',
    'متجر إلكتروني'
  ],
  authors: [{ name: 'WrestlerCorner Team' }],
  creator: 'WrestlerCorner',
  publisher: 'WrestlerCorner',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'),
  alternates: {
    canonical: '/',
    languages: {
      'ar': '/ar',
      'en': '/en',
    },
  },
  openGraph: {
    type: 'website',
    locale: 'ar_AE',
    url: '/',
    title: 'ركن المصارع - WrestlerCorner',
    description: 'متجر ركن المصارع - أفضل متجر لبيع منتجات المصارعة الحرة والملابس الرياضية في الإمارات والخليج',
    siteName: 'ركن المصارع - WrestlerCorner',
    images: [
      {
        url: '/images/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'ركن المصارع - WrestlerCorner',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ركن المصارع - WrestlerCorner',
    description: 'متجر ركن المصارع - أفضل متجر لبيع منتجات المصارعة الحرة والملابس الرياضية في الإمارات والخليج',
    images: ['/images/og-image.jpg'],
    creator: '@wrestlercorner',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ar" dir="rtl" className={`${inter.variable} ${cairo.variable} ${bebasNeue.variable}`}>
      <head>
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
        <link rel="manifest" href="/site.webmanifest" />
        <meta name="theme-color" content="#D40000" />
        <meta name="msapplication-TileColor" content="#D40000" />
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=5" />
        
        {/* Preconnect to external domains */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://res.cloudinary.com" />
        
        {/* Google Analytics */}
        {process.env.NEXT_PUBLIC_GA_ID && (
          <>
            <script
              async
              src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GA_ID}`}
            />
            <script
              dangerouslySetInnerHTML={{
                __html: `
                  window.dataLayer = window.dataLayer || [];
                  function gtag(){dataLayer.push(arguments);}
                  gtag('js', new Date());
                  gtag('config', '${process.env.NEXT_PUBLIC_GA_ID}', {
                    page_title: document.title,
                    page_location: window.location.href,
                  });
                `,
              }}
            />
          </>
        )}
        
        {/* Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Organization',
              name: 'ركن المصارع - WrestlerCorner',
              alternateName: 'WrestlerCorner',
              url: process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000',
              logo: `${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/images/logo.png`,
              description: 'متجر ركن المصارع - أفضل متجر لبيع منتجات المصارعة الحرة والملابس الرياضية في الإمارات والخليج',
              address: {
                '@type': 'PostalAddress',
                addressCountry: 'AE',
                addressRegion: 'Dubai',
              },
              contactPoint: {
                '@type': 'ContactPoint',
                contactType: 'customer service',
                availableLanguage: ['Arabic', 'English'],
              },
              sameAs: [
                'https://www.instagram.com/wrestlercorner',
                'https://www.twitter.com/wrestlercorner',
                'https://www.facebook.com/wrestlercorner',
              ],
            }),
          }}
        />
      </head>
      <body className="min-h-screen bg-background font-arabic antialiased">
        <div id="root">
          {children}
        </div>
        
        {/* Portal for modals */}
        <div id="modal-root" />
        
        {/* Portal for toasts */}
        <div id="toast-root" />
      </body>
    </html>
  );
}

