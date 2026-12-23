import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Navbar from '../Navbar';

const PROPS = {
  name: 'Grab Food Companion',
  logoSrc: '/icons/icon.svg',
  links: [],
  groups: [
    {
      label: 'Foods',
      items: [
        { href: '/foods/wheel/', label: 'Wheel' },
        { href: '/foods/randomizer', label: 'Randomizer' },
      ],
    },
    {
      label: 'Schedules',
      items: [{ href: '/schedule/vietnam', label: 'Vietnam' }],
    },
  ],
  githubUrl: 'https://github.com/hieudoanm/companion.grab.food',
};

describe('Navbar', () => {
  it('renders the brand and GitHub link', () => {
    render(<Navbar {...PROPS} />);
    expect(screen.getByText('Grab Food Companion')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'GitHub' })).toHaveAttribute(
      'href',
      'https://github.com/hieudoanm/companion.grab.food'
    );
  });

  it('renders flat links', () => {
    render(
      <Navbar
        {...PROPS}
        groups={[]}
        links={[{ label: 'Docs', href: '/docs' }]}
      />
    );
    expect(screen.getByRole('link', { name: 'Docs' })).toHaveAttribute(
      'href',
      '/docs'
    );
  });

  it('opens a dropdown and links its items', async () => {
    const user = userEvent.setup();
    render(<Navbar {...PROPS} />);
    await user.click(screen.getByRole('button', { name: 'Foods' }));
    expect(screen.getByRole('link', { name: 'Randomizer' })).toHaveAttribute(
      'href',
      '/foods/randomizer'
    );
    await user.click(screen.getByRole('button', { name: 'Schedules' }));
    expect(screen.getByRole('link', { name: 'Vietnam' })).toHaveAttribute(
      'href',
      '/schedule/vietnam'
    );
  });
  it('renders external flat links', () => {
    render(
      <Navbar
        {...PROPS}
        groups={[]}
        links={[{ label: 'GitHub', href: 'https://github.com/example/repo' }]}
      />
    );

    expect(screen.getAllByRole('link', { name: 'GitHub' })[0]).toHaveAttribute(
      'href',
      'https://github.com/example/repo'
    );
  });
});
