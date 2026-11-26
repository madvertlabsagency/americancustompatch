import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import Tracking from './components/Tracking';
import './globals.css';
import { withBase } from '@/lib/base';

// Self hosted so the page never waits on a font CDN: Bebas Neue (tall varsity headings) and Manrope (body).
// The CSS variable names are kept from the template; they point at the American Custom Patch fonts.
const archivo = localFont({ src: './fonts/bebas-neue-latin-400-normal.woff2', weight: '400', variable: '--font-archivo', display: 'swap' });
const dm = localFont({
  src: [
    { path: './fonts/manrope-latin-400-normal.woff2', weight: '400' },
    { path: './fonts/manrope-latin-600-normal.woff2', weight: '600' },
    { path: './fonts/manrope-latin-700-normal.woff2', weight: '700' },
  ],
  variable: '--font-dm',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  title: 'American Custom Patch, Get a Free Quote',
  description:
    'Premium custom PVC, embroidered, chenille, woven and sublimated patches, plus key chains and stickers. Free design, free mockup in 24 hours, free setup and free shipping. Orders from 10 pieces.',
  icons: { icon: withBase('/assets/logo-160.webp') },
  openGraph: { title: 'American Custom Patch, Get a Free Quote', images: [withBase('/assets/logo-og.png')] },
};

export const viewport: Viewport = { themeColor: '#0B1F4B', width: 'device-width', initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${archivo.variable} ${dm.variable}`}
      style={
        {
          '--img-bg-light': `url(${withBase('/assets/bg-pattern-light.svg')})`,
          '--img-bg-dark': `url(${withBase('/assets/bg-pattern-dark.svg')})`,
          '--img-icons': `url(${withBase('/assets/icons-3d-sprite.svg')})`,
        } as React.CSSProperties
      }
    >
      <body>
        {children}
        <Tracking />
      </body>
    </html>
  );
}
