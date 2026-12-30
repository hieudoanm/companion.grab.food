import { render, screen } from '@testing-library/react';
import MobileHomePage from '@/app/page';

describe('MobileHomePage', () => {
  it('renders the app hub', () => {
    render(<MobileHomePage />);
    expect(
      screen.getByRole('heading', {
        name: 'Grab Food Companion for GrabFood Vietnam',
      })
    ).toBeInTheDocument();
  });

  it('puts GrabFood Vietnam one tap away', () => {
    render(<MobileHomePage />);
    expect(screen.getByTestId('grab-home-cta')).toHaveAttribute(
      'href',
      'https://food.grab.com/vn/vi/'
    );
    expect(screen.getByTestId('hero-randomizer')).toHaveAttribute(
      'href',
      '/foods/randomizer'
    );
  });

  it('links to the food randomizer', () => {
    render(<MobileHomePage />);
    expect(screen.getByTestId('tool-card-foodsrandomizer')).toHaveAttribute(
      'href',
      '/foods/randomizer'
    );
  });

  it('links to schedules', () => {
    render(<MobileHomePage />);
    expect(screen.getByTestId('tool-card-schedulevietnam')).toHaveAttribute(
      'href',
      '/schedule/vietnam'
    );
  });
});
