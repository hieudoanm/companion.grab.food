import { render, screen } from '@testing-library/react';

vi.mock('@/styles/globals.css', () => ({}));
vi.mock('@/components/atoms/ServiceWorker', () => ({
  ServiceWorker: () => null,
}));

import RootLayout, { metadata } from '../layout';

describe('RootLayout', () => {
  it('renders children', () => {
    render(
      <RootLayout>
        <div>child</div>
      </RootLayout>
    );
    expect(screen.getByText('child')).toBeInTheDocument();
  });

  it('sets html data-theme', () => {
    render(
      <RootLayout>
        <div />
      </RootLayout>
    );
    expect(document.documentElement).toHaveAttribute(
      'data-theme',
      'grab-food-light'
    );
  });
});

describe('metadata', () => {
  it('has correct default title', () => {
    expect(metadata.title).toBe('Grab Food Companion');
  });
});
