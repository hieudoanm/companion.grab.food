import { render, screen } from '@testing-library/react';
import Hero from '../Hero';

describe('Hero', () => {
  it('renders hash and external actions', () => {
    render(
      <Hero
        title="Title"
        description="Description"
        primary={{ label: 'Features', href: '#features' }}
        secondary={{
          label: 'GitHub',
          href: 'https://github.com/example/repo',
          external: true,
        }}
        stats={[{ value: 1, label: 'stat' }]}
      />
    );

    expect(screen.getByRole('link', { name: 'Features' })).toHaveAttribute(
      'href',
      '#features'
    );
    expect(screen.getByRole('link', { name: 'GitHub' })).toHaveAttribute(
      'target',
      '_blank'
    );
  });

  it('renders without a secondary action', () => {
    render(
      <Hero
        title="Title"
        description="Description"
        primary={{ label: 'Start', href: '/start' }}
        stats={[]}
      />
    );

    expect(
      screen.queryByRole('link', { name: 'GitHub' })
    ).not.toBeInTheDocument();
  });
});
