import type { Metadata } from 'next';
import type { FC } from 'react';

import {
  PiAndroidLogo,
  PiAppleLogo,
  PiBrain,
  PiLinuxLogo,
  PiTerminal,
  PiWindowsLogo,
} from 'react-icons/pi';
import DownloadsTemplate from '@/components/templates/DownloadsTemplate';
import type { DownloadCell } from '@/components/templates/DownloadsTemplate';

export const metadata: Metadata = {
  title: 'Downloads',
  description:
    'Download the Grab Food Companion mobile app and grab-food CLI from the latest GitHub release.',
  alternates: { canonical: '/downloads/' },
};

const GITHUB = 'https://github.com/hieudoanm/companion.grab.food';
const RELEASES = `${GITHUB}/releases/latest/download`;
const RELEASE_PAGE = `${GITHUB}/releases/latest`;

const MOBILE: DownloadCell[] = [
  {
    name: 'Android',
    icon: PiAndroidLogo,
    desc: 'Debug APK built by CI; suitable for sideloading.',
    assets: [
      {
        label: 'APK',
        href: `${RELEASES}/grab-food-companion-android.apk`,
      },
    ],
  },
  {
    name: 'iOS',
    icon: PiAppleLogo,
    desc: 'Unsigned xcarchive; requires Apple signing before installation.',
    assets: [
      {
        label: 'xcarchive',
        href: `${RELEASES}/grab-food-companion-ios.xcarchive.zip`,
      },
    ],
  },
];

const CLI: DownloadCell[] = [
  {
    name: 'macOS (Silicon)',
    icon: PiAppleLogo,
    desc: 'Apple Silicon Macs — M1 and later.',
    assets: [
      {
        label: 'Apple Silicon',
        href: `${RELEASES}/cli-grab-food-aarch64-apple-darwin`,
      },
    ],
  },
  {
    name: 'macOS (Intel)',
    icon: PiAppleLogo,
    desc: 'Intel-based Macs.',
    assets: [
      { label: 'Intel', href: `${RELEASES}/cli-grab-food-x86_64-apple-darwin` },
    ],
  },
  {
    name: 'Linux',
    icon: PiLinuxLogo,
    desc: 'x86_64 and ARM64 GNU/Linux distributions.',
    assets: [
      {
        label: 'x86_64',
        href: `${RELEASES}/cli-grab-food-x86_64-unknown-linux-gnu`,
      },
      {
        label: 'ARM64',
        href: `${RELEASES}/cli-grab-food-aarch64-unknown-linux-gnu`,
      },
    ],
  },
  {
    name: 'Windows',
    icon: PiWindowsLogo,
    desc: 'Windows 10/11, x86_64 and ARM64.',
    assets: [
      {
        label: '.exe',
        href: `${RELEASES}/cli-grab-food-x86_64-pc-windows-msvc.exe`,
      },
      {
        label: 'ARM64 (.exe)',
        href: `${RELEASES}/cli-grab-food-aarch64-pc-windows-msvc.exe`,
      },
    ],
  },
];

const MODELS: DownloadCell[] = [];

const Downloads: FC = () => (
  <DownloadsTemplate
    title="Download Grab Food Companion"
    tagline="Mobile app artifacts and the grab-food command-line tool."
    releaseUrl={RELEASE_PAGE}
    sections={[
      { icon: PiAndroidLogo, title: 'Mobile', cells: MOBILE },
      { icon: PiTerminal, title: 'CLI', cells: CLI, dropdown: true },
      ...(MODELS.length > 0
        ? [{ icon: PiBrain, title: 'Models', cells: MODELS }]
        : []),
    ]}
  />
);

export default Downloads;
