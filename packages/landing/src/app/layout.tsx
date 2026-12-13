import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import '@/styles/globals.css';
import { FC, ReactNode } from 'react';
import { ServiceWorker } from '@/components/atoms/ServiceWorker';
import Navbar from '@/components/molecules/Navbar';
import { OfflineBadge } from '@/components/atoms/OfflineBadge';

const THEME_INIT_SCRIPT = `(function(){try{var t=localStorage.getItem('grab-food-theme');if(!t){t='grab-food-light';}document.documentElement.setAttribute('data-theme',t);}catch(e){}})();`;

export const metadata: Metadata = {
  title: 'Grab Food Companion',
  description: 'Spin the reel and let fate pick your next meal',
  keywords: [
    'food randomizer',
    'meal wheel',
    'dish picker',
    'what to eat',
    'dinner ideas',
    'meal planner',
    'food wheel',
  ],
  authors: [
    {
      name: 'hieudoan',
      url: 'https://github.com/hieudoanm/companion.grab.food',
    },
  ],
  category: 'lifestyle',
  metadataBase: new URL('https://hieudoanm.github.io/companion.grab.food/'),
  openGraph: {
    type: 'website',
    siteName: 'Grab Food Companion',
    url: 'https://hieudoanm.github.io/companion.grab.food/',
    title: 'Spin the wheel, eat better',
    description:
      'Spin the reel and let fate pick your next meal, with a weekly schedule and a reusable dish list.',
    images: [
      {
        url: '/og.png',
        width: 1280,
        height: 640,
        alt: 'Grab Food Companion — Spin the wheel, eat better',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Spin the wheel, eat better',
    description:
      'Spin the reel and let fate pick your next meal, with a weekly schedule and a reusable dish list.',
    images: ['/og.png'],
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: 'black-translucent',
    title: 'Grab Food Companion',
  },
  icons: {
    apple: [
      {
        url: `${process.env.NEXT_PUBLIC_BASE_PATH ?? ''}/icons/icon-180x180.png`,
        sizes: '180x180',
      },
    ],
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
};

const inter = Inter({ subsets: ['latin'] });

const GITHUB_URL = 'https://github.com/hieudoanm/companion.grab.food';
const LOGO = `${process.env.NEXT_PUBLIC_BASE_PATH ?? ''}/logo.svg`;

const TOOL_ITEMS = (base: string) => [
  { href: `${base}/wheel/`, label: 'Wheel' },
  { href: `${base}/randomizer/`, label: 'Randomizer' },
  { href: `${base}/dishes/`, label: 'Dishes' },
];

const NAV_LINKS = [{ label: 'Downloads', href: '/downloads/' }];

const NAV_GROUPS = [
  { label: 'Foods', items: TOOL_ITEMS('/foods') },
  { label: 'Drinks', items: TOOL_ITEMS('/drinks') },
  {
    label: 'Snacks',
    items: [
      { href: '/snacks/wheel/', label: 'Wheel' },
      { href: '/snacks/randomizer/', label: 'Randomizer' },
      { href: '/snacks/dishes/', label: 'Snacks' },
    ],
  },
  {
    label: 'Schedules',
    items: [
      { href: '/schedule/', label: 'Overview' },
      { href: '/schedule/sheldon/', label: "Sheldon's Schedule" },
      { href: '/schedule/vietnam/', label: 'Vietnam' },
      { href: '/schedule/united-kingdom/', label: 'United Kingdom' },
    ],
  },
];

const JSON_LD = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      name: 'Grab Food Companion',
      url: 'https://hieudoanm.github.io/companion.grab.food/',
      description: 'Spin the reel and let fate pick your next meal',
    },
    {
      '@type': 'WebApplication',
      name: 'Grab Food Companion',
      applicationCategory: 'LifestyleApplication',
      description:
        'Spin the reel and let fate pick your next meal, with a weekly schedule and a reusable dish list.',
      url: 'https://hieudoanm.github.io/companion.grab.food/',
      codeRepository: 'https://github.com/hieudoanm/companion.grab.food',
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    },
  ],
};

const RootLayout: FC<{ children: ReactNode }> = ({ children }) => (
  <html lang="en" data-theme="grab-food-light" className={inter.className}>
    <body className="bg-base-100 text-base-content h-screen overflow-y-auto">
      <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }}
      />
      <Navbar
        name="Grab Food Companion"
        logoSrc={LOGO}
        links={NAV_LINKS}
        groups={NAV_GROUPS}
        githubUrl={GITHUB_URL}
      />
      {children}
      <ServiceWorker />
      <div className="pointer-events-none fixed right-4 bottom-4 z-50">
        <OfflineBadge />
      </div>
    </body>
  </html>
);

export default RootLayout;
