import type { Metadata, Viewport } from 'next';
import './globals.css';
import { ServiceWorkerRegister } from '@/components/ServiceWorkerRegister';
import { CookieNotice } from '@/components/CookieNotice';
import { Analytics } from '@/components/Analytics';

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';

export const metadata: Metadata = {
  ...(process.env.NEXT_PUBLIC_SITE_URL ? { metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL), alternates: { canonical: `${basePath}/` } } : {}),
  title: 'Landing Pages Premium | PC Solutions',
  description: 'Landing pages profissionais, rápidas e prontas para anúncios. Design exclusivo, copy estratégica e entrega em até 7 dias. A partir de R$697.',
  applicationName: 'PC Solutions',
  keywords: ['landing page', 'landing page profissional', 'criação de landing page', 'página de vendas', 'PC Solutions', 'Pedro Crisóstomo', 'Fortaleza'],
  openGraph: {
    type: 'website', locale: 'pt_BR', siteName: 'PC Solutions',
    title: 'Landing Pages Premium que vendem | PC Solutions',
    description: 'Landing pages premium a partir de R$697, prontas para Meta, Google e TikTok Ads.',
    ...(process.env.NEXT_PUBLIC_SITE_URL ? { images: [{ url: `${basePath}/icons/icon-512.png`, width: 512, height: 512, alt: 'Marca PC Solutions' }] } : {}),
  },
  twitter: { card: 'summary', title: 'Landing Pages Premium | PC Solutions', description: 'Landing pages profissionais prontas para anúncios.' },
  manifest: `${basePath}/manifest.webmanifest`,
  appleWebApp: {
    capable: true,
    statusBarStyle: 'black-translucent',
    title: 'PC Solutions',
  },
  icons: {
    icon: [{ url: `${basePath}/icons/icon.svg?v=pc-solutions-20261031`, type: 'image/svg+xml' }, { url: `${basePath}/icons/icon-192.png?v=pc-solutions-20261031`, sizes: '192x192', type: 'image/png' }],
    apple: `${basePath}/icons/icon-192.png`,
  },
};

export const viewport: Viewport = {
  themeColor: '#0A0A0C',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <body>
        <ServiceWorkerRegister />
        {children}
        <CookieNotice />
        <Analytics />
      </body>
    </html>
  );
}
