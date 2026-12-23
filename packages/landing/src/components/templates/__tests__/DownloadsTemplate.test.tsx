import { render, screen } from '@testing-library/react';
import { PiDownloadSimple } from 'react-icons/pi';
import DownloadsTemplate from '../DownloadsTemplate';

const ICON = PiDownloadSimple;

describe('DownloadsTemplate', () => {
  it('merges platform variants and disambiguates duplicate asset labels', () => {
    render(
      <DownloadsTemplate
        title="Downloads"
        tagline="Pick your platform"
        releaseUrl="https://example.com/releases"
        sections={[
          {
            title: 'CLI',
            icon: ICON,
            dropdown: true,
            cells: [
              {
                name: 'macOS (Silicon)',
                icon: ICON,
                desc: 'Apple Silicon',
                assets: [{ label: 'Installer', href: '/silicon' }],
              },
              {
                name: 'macOS (Intel)',
                icon: ICON,
                desc: 'Intel Macs',
                assets: [{ label: 'Installer', href: '/intel' }],
              },
            ],
          },
        ]}
      />
    );

    expect(screen.getByRole('heading', { name: 'macOS' })).toBeInTheDocument();
    expect(
      screen.getByRole('link', { name: /Silicon Installer/ })
    ).toHaveAttribute('href', '/silicon');
    expect(
      screen.getByRole('link', { name: /Intel Installer/ })
    ).toHaveAttribute('href', '/intel');
    expect(
      screen.getByRole('link', { name: 'latest release' })
    ).toHaveAttribute('href', 'https://example.com/releases');
  });

  it('renders plain cells with commands and install guides', () => {
    render(
      <DownloadsTemplate
        title="Downloads"
        sections={[
          {
            title: 'CLI',
            dropdown: true,
            cells: [
              {
                name: 'Linux',
                icon: ICON,
                desc: 'x86_64 Linux',
                plain: true,
                command: 'curl -fsSL example.com | sh',
                guide: '/guide/',
                assets: [{ label: 'Binary', href: '/linux' }],
              },
            ],
          },
        ]}
      />
    );

    expect(screen.getByText('curl -fsSL example.com | sh')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Binary' })).toHaveAttribute(
      'href',
      '/linux'
    );
    expect(
      screen.getByRole('link', { name: 'How to install →' })
    ).toHaveAttribute('href', '/guide');
  });

  it('renders notes, children and panels with body or raw content', () => {
    render(
      <DownloadsTemplate
        title="Downloads"
        main={false}
        sections={[
          {
            title: 'CLI',
            cells: [
              {
                name: 'Windows',
                icon: ICON,
                desc: 'Windows x64',
                assets: [{ label: 'EXE', href: '/windows' }],
              },
            ],
            note: <p>Install note</p>,
          },
        ]}
        panels={[
          {
            title: 'Shell install',
            icon: ICON,
            body: 'Use the installer script',
            command: 'irm example.com | iex',
          },
          {
            title: 'Raw panel',
            content: <p>Raw panel content</p>,
          },
        ]}>
        <p>Extra child content</p>
      </DownloadsTemplate>
    );

    expect(screen.getByText('Install note')).toBeInTheDocument();
    expect(screen.getByText('Extra child content')).toBeInTheDocument();
    expect(screen.getByText('Use the installer script')).toBeInTheDocument();
    expect(screen.getByText('irm example.com | iex')).toBeInTheDocument();
    expect(screen.getByText('Raw panel content')).toBeInTheDocument();
  });

  it('hides empty and untitled sections', () => {
    const { container } = render(
      <DownloadsTemplate
        title="Downloads"
        sections={[
          {
            cells: [
              { name: 'Empty', icon: ICON, desc: 'No assets', assets: [] },
            ],
          },
        ]}
      />
    );

    expect(screen.queryByText('Empty')).not.toBeInTheDocument();
    expect(container.querySelector('main')).not.toBeNull();
  });
});
