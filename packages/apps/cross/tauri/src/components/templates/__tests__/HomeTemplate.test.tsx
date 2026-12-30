import { render, screen } from '@testing-library/react';
import { PiPackage } from 'react-icons/pi';

import { HomeTemplate } from '../HomeTemplate';

const base = {
  title: 'Food',
  description: 'Test app',
  items: [
    {
      label: 'Tool One',
      description: 'First tool',
      icon: PiPackage,
      href: '/randomizer/',
    },
  ],
};

describe('HomeTemplate', () => {
  it('renders the title and description', () => {
    render(<HomeTemplate {...base} />);
    expect(screen.getByRole('heading', { name: 'Food' })).toBeInTheDocument();
    expect(screen.getByText('Test app')).toBeInTheDocument();
  });

  it('renders tool cards', () => {
    render(<HomeTemplate {...base} />);
    expect(screen.getByTestId('tool-card-randomizer')).toBeInTheDocument();
    expect(screen.getByText('Tool One')).toBeInTheDocument();
    expect(screen.getByText('First tool')).toBeInTheDocument();
  });

  it('links each tool card to its route', () => {
    render(<HomeTemplate {...base} />);
    expect(screen.getByTestId('tool-card-randomizer')).toHaveAttribute(
      'href',
      '/randomizer'
    );
  });

  it('renders the quick-order hero when enabled', () => {
    render(
      <HomeTemplate
        {...base}
        heroHighlight="for GrabFood Vietnam"
        showQuickOrder
      />
    );
    expect(screen.getByTestId('grab-order-panel')).toBeInTheDocument();
    expect(screen.getByTestId('hero-randomizer')).toHaveAttribute(
      'href',
      '/foods/randomizer'
    );
    expect(screen.getByTestId('hero-grab-link')).toHaveAttribute(
      'href',
      'https://food.grab.com/vn/vi/'
    );
    expect(screen.getByText('for GrabFood Vietnam')).toBeInTheDocument();
  });

  it('renders children when provided', () => {
    render(
      <HomeTemplate {...base}>
        <div data-testid="extra-section">extra</div>
      </HomeTemplate>
    );
    expect(screen.getByTestId('extra-section')).toBeInTheDocument();
  });

  it('renders a back link when showBackLink is set', () => {
    render(<HomeTemplate {...base} showBackLink />);
    expect(screen.getByTestId('back-home')).toHaveAttribute('href', '/');
  });
});
