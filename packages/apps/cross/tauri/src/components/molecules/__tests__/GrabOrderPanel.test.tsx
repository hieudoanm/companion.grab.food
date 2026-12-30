import { render, screen } from '@testing-library/react';
import { GrabOrderPanel } from '../GrabOrderPanel';

describe('GrabOrderPanel', () => {
  it('links directly to the localized GrabFood Vietnam storefront', () => {
    render(<GrabOrderPanel />);
    expect(screen.getByTestId('grab-home-cta')).toHaveAttribute(
      'href',
      'https://food.grab.com/vn/vi/'
    );
    expect(screen.getByTestId('grab-home-cta')).toHaveAttribute(
      'target',
      '_blank'
    );
  });

  it('offers popular Vietnamese food searches', () => {
    render(<GrabOrderPanel />);
    expect(screen.getByRole('link', { name: 'Phở' })).toHaveAttribute(
      'href',
      'https://food.grab.com/vn/vi/restaurants?search=Pho'
    );
    expect(screen.getByRole('link', { name: 'Cà phê sữa đá' })).toHaveAttribute(
      'href',
      'https://food.grab.com/vn/vi/restaurants?search=Ca%20Phe%20Sua%20Da'
    );
  });
});
