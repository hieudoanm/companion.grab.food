import type { FC } from 'react';
import { PiArrowRight, PiMotorcycle, PiShoppingBag } from 'react-icons/pi';
import { ExternalLink } from '@/components/atoms/ExternalLink';
import { GRAB_FOOD_HOME_URL, grabFoodSearchUrl } from '@/lib/grab';

const QUICK_SEARCHES = [
  { label: 'Phở', query: 'Pho' },
  { label: 'Bánh mì', query: 'Banh Mi' },
  { label: 'Cà phê sữa đá', query: 'Ca Phe Sua Da' },
];

export const GrabOrderPanel: FC = () => (
  <aside
    aria-label="Quick GrabFood ordering"
    data-testid="grab-order-panel"
    className="border-primary/20 bg-base-100/85 shadow-primary/10 relative overflow-hidden rounded-[2rem] border p-6 shadow-2xl backdrop-blur sm:p-7">
    <div
      aria-hidden="true"
      className="bg-primary/10 absolute -top-20 -right-20 h-44 w-44 rounded-full blur-3xl"
    />
    <div className="relative flex h-full flex-col gap-5">
      <div className="flex items-start justify-between gap-4">
        <span className="bg-primary/10 text-primary inline-flex items-center rounded-full px-3 py-1 text-xs font-bold tracking-widest uppercase">
          Fast lane
        </span>
        <span className="bg-primary text-primary-content flex h-11 w-11 items-center justify-center rounded-2xl shadow-lg">
          <PiMotorcycle className="h-6 w-6" aria-hidden="true" />
        </span>
      </div>

      <div>
        <h2 className="font-serif text-3xl font-bold tracking-tight">
          Hungry already?
        </h2>
        <p className="text-base-content/65 mt-2 text-sm leading-6">
          Skip the decision maze and open GrabFood Vietnam directly, or tap a
          popular search below.
        </p>
      </div>

      <div className="bg-primary text-primary-content shadow-primary/20 rounded-3xl p-4 shadow-lg">
        <div className="flex items-center gap-3">
          <span className="bg-primary-content/15 flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl">
            <PiShoppingBag className="h-5 w-5" aria-hidden="true" />
          </span>
          <div className="min-w-0">
            <p className="m-0 text-sm font-bold">GrabFood Vietnam</p>
            <p className="text-primary-content/70 m-0 truncate text-xs">
              food.grab.com/vn/vi
            </p>
          </div>
        </div>
      </div>

      <ExternalLink
        href={GRAB_FOOD_HOME_URL}
        data-testid="grab-home-cta"
        className="btn btn-primary btn-lg shadow-primary/25 w-full rounded-full text-base font-bold shadow-lg">
        Open GrabFood Vietnam
        <PiArrowRight className="h-5 w-5" aria-hidden="true" />
      </ExternalLink>

      <div>
        <p className="text-base-content/50 m-0 text-xs font-bold tracking-widest uppercase">
          Popular searches
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          {QUICK_SEARCHES.map((item) => (
            <ExternalLink
              key={item.query}
              href={grabFoodSearchUrl(item.query)}
              className="btn btn-outline btn-sm rounded-full px-4">
              {item.label}
            </ExternalLink>
          ))}
        </div>
      </div>
    </div>
  </aside>
);

GrabOrderPanel.displayName = 'GrabOrderPanel';
