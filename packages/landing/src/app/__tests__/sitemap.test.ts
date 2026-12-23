import sitemap from '../sitemap';

describe('sitemap', () => {
  it('lists the marketing routes under the site base', () => {
    const urls = sitemap().map((entry) => entry.url);
    expect(urls).toEqual([
      'https://hieudoanm.github.io/companion.grab.food/',
      'https://hieudoanm.github.io/companion.grab.food/downloads/',
    ]);
  });
});
