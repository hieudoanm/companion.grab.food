import type { NextConfig } from 'next';

const NODE_ENV = process.env.NODE_ENV ?? 'development';
// `BASE_PATH` env wins when set (CI passes /companion.grab.food; e2e passes '' for a root
// build that `serve out` can host at localhost:3000).
const BASE_PATH =
  process.env.BASE_PATH ??
  (NODE_ENV === 'production' ? '/companion.grab.food' : '');

const nextConfig: NextConfig = {
  turbopack: {
    rules: {
      '*.css': {
        loaders: ['@tailwindcss/turbopack'],
      },
    },
  },

  output: 'export',
  trailingSlash: true,
  reactStrictMode: true,
  poweredByHeader: false,
  // GitHub Pages project site lives under /companion.grab.food/
  basePath: BASE_PATH,
  assetPrefix: BASE_PATH,
  env: {
    NEXT_PUBLIC_BASE_PATH: BASE_PATH,
  },
  images: { unoptimized: true },
  compiler: {
    removeConsole: NODE_ENV === 'production',
  },
};

export default nextConfig;
