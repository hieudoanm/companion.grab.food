import type { MetadataRoute } from 'next';

export const dynamic = 'force-static';

// URLs are relative so they resolve against the manifest URL, which keeps
// them correct under the /companion.grab.food base path used by GitHub Pages.
const manifest = (): MetadataRoute.Manifest => ({
  name: 'Grab Food Companion — Food & Drink Randomizer',
  short_name: 'Grab Food Companion',
  description:
    'Spin the reel and let fate pick your next meal, with a weekly schedule and a reusable dish list.',
  start_url: './',
  scope: './',
  display: 'standalone',
  background_color: '#ffffff',
  theme_color: '#dc2626',
  orientation: 'any',
  lang: 'en',
  dir: 'ltr',
  categories: ['food and drink'],
  shortcuts: [
    {
      name: 'Download the app',
      short_name: 'Downloads',
      description: 'Download Grab Food Companion',
      url: './downloads/',
      icons: [{ src: 'icons/icon-192x192.png', sizes: '192x192' }],
    },
  ],
  icons: [
    { src: 'icons/icon.svg', sizes: 'any', type: 'image/svg+xml' },
    { src: 'icons/icon-192x192.png', sizes: '192x192', type: 'image/png' },
    {
      src: 'icons/icon-192x192.png',
      sizes: '192x192',
      type: 'image/png',
      purpose: 'maskable',
    },
    { src: 'icons/icon-512x512.png', sizes: '512x512', type: 'image/png' },
    {
      src: 'icons/icon-512x512.png',
      sizes: '512x512',
      type: 'image/png',
      purpose: 'maskable',
    },
  ],
});

export default manifest;
