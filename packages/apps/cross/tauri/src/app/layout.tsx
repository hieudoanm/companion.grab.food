import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import '@/styles/globals.css';
import { FC, ReactNode } from 'react';
import { ServiceWorker } from '@/components/atoms/ServiceWorker';
import Navbar from '@/components/molecules/Navbar';
import { OfflineBadge } from '@/components/atoms/OfflineBadge';
import { GRAB_FOOD_HOME_URL } from '@/lib/grab';

const THEME_INIT_SCRIPT = `(function(){try{var t=localStorage.getItem('grab-food-theme');if(!t){t='grab-food-light';}document.documentElement.setAttribute('data-theme',t);}catch(e){}})();`;

export const metadata: Metadata = {
  title: 'Grab Food Companion',
  description: 'Spin the reel and let fate pick your next meal',
  applicationName: 'Grab Food Companion',
  manifest: '/manifest.json',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'black-translucent',
    title: 'Grab Food Companion',
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: '16x16 32x32 48x48' },
      { url: '/favicon.svg', type: 'image/svg+xml' },
    ],
    apple: [{ url: '/icons/icon-180x180.png', sizes: '180x180' }],
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
};

const inter = Inter({ subsets: ['latin'] });

const GITHUB_URL = 'https://github.com/hieudoanm/companion.grab.food';

const TOOL_ITEMS = (base: string) => [
  { href: `${base}/wheel/`, label: 'Wheel' },
  { href: `${base}/randomizer/`, label: 'Randomizer' },
  { href: `${base}/dishes/`, label: 'Dishes' },
];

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
      { href: '/schedule/scheldon/', label: "Sheldon's Schedule" },
      { href: '/schedule/vietnam/', label: 'Vietnam' },
      { href: '/schedule/united-kingdom/', label: 'United Kingdom' },
    ],
  },
];

const RootLayout: FC<{ children: ReactNode }> = ({ children }) => (
  <html
    lang="en"
    data-theme="grab-food-light"
    suppressHydrationWarning
    className={inter.className}>
    <body className="bg-base-100 text-base-content h-screen overflow-y-auto">
      <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      <Navbar
        name="Grab Food"
        logoSrc="/logo.svg"
        links={[]}
        groups={NAV_GROUPS}
        githubUrl={GITHUB_URL}
        orderUrl={GRAB_FOOD_HOME_URL}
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
