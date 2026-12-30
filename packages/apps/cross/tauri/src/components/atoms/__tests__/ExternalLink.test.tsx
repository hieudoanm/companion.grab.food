import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { openUrl } from '@tauri-apps/plugin-opener';
import { ExternalLink } from '../ExternalLink';

vi.mock('@tauri-apps/plugin-opener', () => ({
  openUrl: vi.fn().mockResolvedValue(undefined),
}));

const openUrlMock = vi.mocked(openUrl);

type TauriWindow = Window & { __TAURI_INTERNALS__?: object };

const enableTauriRuntime = () => {
  (window as TauriWindow).__TAURI_INTERNALS__ = {};
};

describe('ExternalLink', () => {
  afterEach(() => {
    delete (window as TauriWindow).__TAURI_INTERNALS__;
    openUrlMock.mockReset();
    openUrlMock.mockResolvedValue(undefined);
    vi.restoreAllMocks();
  });

  it('renders a safe external browser link', () => {
    render(<ExternalLink href="https://example.com">Example</ExternalLink>);
    const link = screen.getByRole('link', { name: 'Example' });
    expect(link).toHaveAttribute('href', 'https://example.com');
    expect(link).toHaveAttribute('target', '_blank');
    expect(link).toHaveAttribute('rel', 'noopener noreferrer');
  });

  it('uses normal browser navigation outside Tauri', async () => {
    const user = userEvent.setup();
    render(<ExternalLink href="https://example.com">Example</ExternalLink>);
    await user.click(screen.getByRole('link', { name: 'Example' }));
    expect(openUrlMock).not.toHaveBeenCalled();
  });

  it('hands the URL to the operating system inside Tauri', async () => {
    enableTauriRuntime();
    const user = userEvent.setup();
    render(<ExternalLink href="https://example.com">Example</ExternalLink>);
    await user.click(screen.getByRole('link', { name: 'Example' }));
    expect(openUrlMock).toHaveBeenCalledWith('https://example.com');
  });

  it('does not override a click prevented by the caller', async () => {
    enableTauriRuntime();
    const user = userEvent.setup();
    render(
      <ExternalLink
        href="https://example.com"
        onClick={(event) => event.preventDefault()}>
        Example
      </ExternalLink>
    );
    await user.click(screen.getByRole('link', { name: 'Example' }));
    expect(openUrlMock).not.toHaveBeenCalled();
  });

  it('falls back to window.open when the native opener fails', async () => {
    enableTauriRuntime();
    openUrlMock.mockRejectedValueOnce(new Error('blocked'));
    const openWindow = vi.spyOn(window, 'open').mockImplementation(() => null);
    const user = userEvent.setup();
    render(<ExternalLink href="https://example.com">Example</ExternalLink>);
    await user.click(screen.getByRole('link', { name: 'Example' }));
    await waitFor(() => {
      expect(openWindow).toHaveBeenCalledWith(
        'https://example.com',
        '_blank',
        'noopener,noreferrer'
      );
    });
  });
});
