import { render, screen } from '@testing-library/react';
import HomePage from '@/app/page';

global.fetch = vi.fn() as unknown as typeof global.fetch;

describe('HomePage', () => {
  it('renders the marketing hero', () => {
    render(<HomePage />);
    expect(
      screen.getByRole('heading', { name: "Can't decide what to eat?" })
    ).toBeInTheDocument();
  });

  it('links the primary action to downloads', () => {
    render(<HomePage />);
    expect(
      screen.getAllByRole('link', { name: 'Download the app' })[0]
    ).toHaveAttribute('href', '/downloads');
  });
});
