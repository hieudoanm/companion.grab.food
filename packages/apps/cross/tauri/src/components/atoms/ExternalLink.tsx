'use client';

import { openUrl } from '@tauri-apps/plugin-opener';
import type { AnchorHTMLAttributes, FC, MouseEventHandler } from 'react';

interface ExternalLinkProps extends Omit<
  AnchorHTMLAttributes<HTMLAnchorElement>,
  'href' | 'rel' | 'target'
> {
  href: string;
  rel?: string;
  target?: string;
}

const isTauriRuntime = (): boolean =>
  typeof window !== 'undefined' && '__TAURI_INTERNALS__' in window;

export const ExternalLink: FC<ExternalLinkProps> = ({
  children,
  href,
  onClick,
  rel = 'noopener noreferrer',
  target = '_blank',
  ...props
}) => {
  const handleClick: MouseEventHandler<HTMLAnchorElement> = (event) => {
    onClick?.(event);
    if (event.defaultPrevented || !isTauriRuntime()) return;

    event.preventDefault();
    void openUrl(href).catch(() => {
      window.open(href, '_blank', 'noopener,noreferrer');
    });
  };

  return (
    <a {...props} href={href} rel={rel} target={target} onClick={handleClick}>
      {children}
    </a>
  );
};

ExternalLink.displayName = 'ExternalLink';
