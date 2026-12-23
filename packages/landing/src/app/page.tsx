import type { Metadata } from 'next';
import { NextPage } from 'next';
import { PiCalendarBlank, PiListDashes, PiWifiSlash } from 'react-icons/pi';
import Footer from '@/components/molecules/Footer';
import Features, { type Feature } from '@/components/molecules/Features';
import CTA from '@/components/molecules/CTA';
import Hero from '@/components/molecules/Hero';
import { countries, foodsAndDrinks, listSchedules } from '@/data';

export const metadata: Metadata = {
  alternates: { canonical: '/' },
};

const FEATURES: Feature[] = [
  {
    title: 'Dish index',
    body: `Search ${foodsAndDrinks.length} dishes, drinks and snacks across ${countries.length} cuisines`,
    icon: PiListDashes,
  },
  {
    title: 'Weekly schedules',
    body: 'Follow a ready-made plan instead of deciding nightly',
    icon: PiCalendarBlank,
  },
  {
    title: 'Works offline',
    body: 'Installs to your home screen and keeps working without signal',
    icon: PiWifiSlash,
  },
];

const STATS = [
  { value: foodsAndDrinks.length, label: 'items' },
  { value: countries.length, label: 'cuisines' },
  { value: listSchedules().length, label: 'schedules' },
];

const HomePage: NextPage = () => {
  return (
    <div className="bg-base-100 min-h-dvh">
      <main id="top">
        <Hero
          title={
            <>
              Can&apos;t decide{' '}
              <span className="text-primary">what to eat?</span>
            </>
          }
          description="Grab Food Companion turns dinner indecision into a game with cuisine wheels, dish randomizers and weekly dining schedules — now packaged as a mobile app."
          primary={{ label: 'Download the app', href: '/downloads/' }}
          secondary={{
            label: 'View on GitHub',
            href: 'https://github.com/hieudoanm/companion.grab.food',
            external: true,
          }}
          stats={STATS}>
          <figure className="w-full max-w-sm justify-self-center lg:justify-self-end">
            <figcaption className="text-base-content/50 mb-3 text-xs font-bold tracking-widest uppercase">
              Example pick
            </figcaption>
            <div className="border-base-content/10 bg-base-200 rounded-3xl border p-10 text-center">
              <span className="text-7xl" aria-hidden="true">
                🍣
              </span>
              <p className="mt-5 font-serif text-3xl font-bold">Sushi</p>
              <p className="text-base-content/60 mt-2 text-sm">
                🇯🇵 Japanese · Main course
              </p>
              <span className="badge badge-primary badge-outline mt-6">
                Your meal
              </span>
            </div>
          </figure>
        </Hero>

        <Features
          title="Everything you need to end dinner indecision."
          description="Fast, offline, and free — every tool in one mobile app."
          features={FEATURES}
        />

        <CTA
          title="Still can't decide?"
          description="Let fate pick tonight's meal — it takes less time than scrolling delivery apps."
          primary={{ label: 'Download the app', href: '/downloads/' }}
          secondary={{
            label: 'View Docs',
            href: 'https://github.com/hieudoanm/companion.grab.food#readme',
            external: true,
          }}
        />
      </main>

      <Footer
        name="grab-food"
        tagline="Food & Drink · Static site · MIT licensed"
        githubUrl="https://github.com/hieudoanm/companion.grab.food"
      />
    </div>
  );
};

export default HomePage;
