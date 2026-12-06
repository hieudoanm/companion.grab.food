import sitemap from '../sitemap';
import { listSchedules } from '@/data';

describe('sitemap', () => {
  it('lists the app routes under the site base', () => {
    const urls = sitemap().map((entry) => entry.url);
    expect(urls).toContain('https://hieudoanm.github.io/companion.grab.food/');
    expect(urls).toContain(
      'https://hieudoanm.github.io/companion.grab.food/foods/wheel/'
    );
    expect(urls).toContain(
      'https://hieudoanm.github.io/companion.grab.food/foods/randomizer/'
    );
    expect(urls).toContain(
      'https://hieudoanm.github.io/companion.grab.food/foods/dishes/'
    );
    expect(urls).toContain(
      'https://hieudoanm.github.io/companion.grab.food/drinks/wheel/'
    );
    expect(urls).toContain(
      'https://hieudoanm.github.io/companion.grab.food/drinks/randomizer/'
    );
    expect(urls).toContain(
      'https://hieudoanm.github.io/companion.grab.food/drinks/dishes/'
    );
    expect(urls).toContain(
      'https://hieudoanm.github.io/companion.grab.food/snacks/wheel/'
    );
    expect(urls).toContain(
      'https://hieudoanm.github.io/companion.grab.food/snacks/randomizer/'
    );
    expect(urls).toContain(
      'https://hieudoanm.github.io/companion.grab.food/snacks/dishes/'
    );
    expect(urls).toContain(
      'https://hieudoanm.github.io/companion.grab.food/schedule/'
    );
  });

  it('includes every schedule detail page', () => {
    const urls = sitemap().map((entry) => entry.url);
    listSchedules().forEach((schedule) => {
      expect(urls).toContain(
        `https://hieudoanm.github.io/companion.grab.food/schedule/${schedule.slug}/`
      );
    });
  });
});
