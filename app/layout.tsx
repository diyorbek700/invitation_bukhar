import type { Metadata, Viewport } from 'next';
import { Manrope, Onest } from 'next/font/google';
import { event, meta } from '@/content/event';
import { AudienceProvider, audienceBootScript } from '@/components/audience';
import { MotionProvider } from '@/components/motion';
import './globals.css';

const manrope = Manrope({
  subsets: ['latin', 'cyrillic'],
  weight: ['500', '600'],
  variable: '--font-manrope',
  display: 'swap',
});

const onest = Onest({
  subsets: ['latin', 'cyrillic'],
  weight: ['400', '500'],
  variable: '--font-onest',
  display: 'swap',
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? event.siteUrl;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: `${event.title} · ${event.dateLabel}`,
  description: meta.description,
  openGraph: {
    type: 'website',
    locale: 'ru_RU',
    siteName: event.company,
    title: `Приглашение на деловой завтрак FlexSoft · ${event.dateLabel}, ${event.startTime}`,
    description: meta.description,
    url: '/',
  },
  twitter: { card: 'summary_large_image' },
  robots: { index: event.indexable, follow: event.indexable },
};

export const viewport: Viewport = {
  themeColor: '#050B1A',
  colorScheme: 'dark',
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru" className={`${manrope.variable} ${onest.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: audienceBootScript }} />
      </head>
      <body>
        <a
          href="#rsvp"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[70] focus:rounded-full focus:bg-gold focus:px-4 focus:py-2 focus:text-[#1b1406]"
        >
          К регистрации
        </a>
        <MotionProvider>
          <AudienceProvider>{children}</AudienceProvider>
        </MotionProvider>
        <div className="grain" aria-hidden="true" />
      </body>
    </html>
  );
}
