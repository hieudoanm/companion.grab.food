import { fireEvent, render, screen } from '@testing-library/react';
import DetailsAutoClose from '../DetailsAutoClose';

describe('DetailsAutoClose', () => {
  it('closes open details when clicking outside', () => {
    const { container } = render(
      <DetailsAutoClose>
        <details open>
          <summary>Download</summary>
          <p>Inside</p>
        </details>
      </DetailsAutoClose>
    );
    const details = container.querySelector('details')!;

    fireEvent.click(document.body);

    expect(details).not.toHaveAttribute('open');
  });

  it('keeps details open when clicking inside', () => {
    const { container } = render(
      <DetailsAutoClose>
        <details open>
          <summary>Download</summary>
          <button type="button">Inside action</button>
        </details>
      </DetailsAutoClose>
    );
    const details = container.querySelector('details')!;

    fireEvent.click(screen.getByRole('button', { name: 'Inside action' }));

    expect(details).toHaveAttribute('open');
  });
});
