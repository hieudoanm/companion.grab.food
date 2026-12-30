import Link from 'next/link';
import { ComponentType, FC, ReactNode } from 'react';
import { PiArrowRight } from 'react-icons/pi';
import { ExternalLink } from '@/components/atoms/ExternalLink';
import { BackLink } from '@/components/molecules/BackLink';
import { GrabOrderPanel } from '@/components/molecules/GrabOrderPanel';
import type { ScheduleMeta } from '@/data';
import { GRAB_FOOD_HOME_URL } from '@/lib/grab';

export interface CourseItem {
  label: string;
  description: string;
  icon: ComponentType<{ className?: string }>;
  href: string;
}

export interface HomeTemplateProps {
  title: string;
  description: string;
  items: CourseItem[];
  children?: ReactNode;
  heroHighlight?: string;
  showBackLink?: boolean;
  showQuickOrder?: boolean;
}

export const CourseGrid: FC<{ items: CourseItem[]; wide?: boolean }> = ({
  items,
  wide = false,
}) => (
  <div
    className={
      wide
        ? 'grid w-full grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3'
        : 'grid w-full max-w-4xl grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3'
    }>
    {items.map(({ label, description: itemDescription, icon: Icon, href }) => (
      <Link
        key={href}
        href={href}
        data-testid={`tool-card-${href.replaceAll('/', '')}`}
        className="group border-base-content/10 bg-base-100/85 hover:border-primary/40 hover:shadow-primary/10 relative overflow-hidden rounded-2xl border p-5 shadow-sm backdrop-blur transition duration-200 hover:-translate-y-1 hover:shadow-xl">
        <div
          aria-hidden="true"
          className="from-primary/0 via-primary/70 to-primary/0 absolute inset-x-0 top-0 h-1 bg-gradient-to-r opacity-0 transition-opacity group-hover:opacity-100"
        />
        <div className="flex items-start justify-between gap-4">
          <div className="bg-primary/10 text-primary flex h-11 w-11 items-center justify-center rounded-xl">
            <Icon className="h-5 w-5" />
          </div>
          <span
            aria-hidden="true"
            className="text-primary translate-x-1 text-lg opacity-0 transition duration-200 group-hover:translate-x-0 group-hover:opacity-100">
            →
          </span>
        </div>
        <h2 className="group-hover:text-primary mt-4 text-base font-bold transition-colors">
          {label}
        </h2>
        <p className="text-base-content/60 mt-1 text-sm leading-6">
          {itemDescription}
        </p>
      </Link>
    ))}
  </div>
);

CourseGrid.displayName = 'CourseGrid';

const emojiIcon = (emoji: string): FC<{ className?: string }> => {
  const EmojiIcon: FC<{ className?: string }> = () => (
    <span className="text-2xl leading-none" aria-hidden="true">
      {emoji}
    </span>
  );
  EmojiIcon.displayName = 'EmojiIcon';
  return EmojiIcon;
};

export const scheduleToCourseItem = (schedule: ScheduleMeta): CourseItem => ({
  label: schedule.label,
  description: schedule.description,
  icon: emojiIcon(schedule.emoji),
  href: `/schedule/${schedule.slug}/`,
});

const HERO_STEPS = [
  {
    step: '01',
    title: 'Choose a lane',
    description: 'Food, drinks, snacks, or a weekly schedule.',
  },
  {
    step: '02',
    title: 'Spin once',
    description: 'Let the app remove the hardest decision.',
  },
  {
    step: '03',
    title: 'Order immediately',
    description: 'Jump straight into the localized GrabFood storefront.',
  },
];

export const HomeTemplate: FC<HomeTemplateProps> = ({
  title,
  description,
  items,
  children,
  heroHighlight,
  showBackLink = false,
  showQuickOrder = false,
}) => (
  <main className="relative isolate min-h-dvh overflow-hidden">
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <div className="bg-primary/10 absolute -top-24 -left-24 h-72 w-72 rounded-full blur-3xl" />
      <div className="bg-accent/10 absolute -right-32 -bottom-32 h-96 w-96 rounded-full blur-3xl" />
    </div>

    <div className="mx-auto flex min-h-dvh w-full max-w-6xl flex-col px-5 py-6 sm:px-8">
      {showBackLink && (
        <div className="mb-4 flex justify-center">
          <BackLink />
        </div>
      )}

      {showQuickOrder ? (
        <section className="grid flex-1 items-center gap-10 py-8 lg:grid-cols-[1.05fr_0.95fr] lg:py-12">
          <div className="max-w-2xl">
            <p className="bg-primary/10 text-primary inline-flex items-center rounded-full px-3 py-1 text-xs font-bold tracking-widest uppercase">
              Vietnam food decision companion
            </p>
            <h1 className="mt-5 font-serif text-5xl leading-[1.02] font-bold tracking-tight text-balance sm:text-6xl">
              {title}
              {heroHighlight && (
                <>
                  {' '}
                  <span className="text-primary block">{heroHighlight}</span>
                </>
              )}
            </h1>
            <p className="text-base-content/65 mt-5 max-w-xl text-base leading-7 sm:text-lg">
              {description}
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/foods/randomizer/"
                data-testid="hero-randomizer"
                className="btn btn-primary btn-lg shadow-primary/25 rounded-full px-8 font-bold shadow-lg">
                Pick my meal
                <PiArrowRight className="h-5 w-5" aria-hidden="true" />
              </Link>
              <ExternalLink
                href={GRAB_FOOD_HOME_URL}
                data-testid="hero-grab-link"
                className="btn btn-outline btn-lg rounded-full px-8 font-bold">
                Open GrabFood
              </ExternalLink>
            </div>

            <ol className="mt-9 grid gap-3 sm:grid-cols-3">
              {HERO_STEPS.map((item) => (
                <li
                  key={item.step}
                  className="border-base-content/10 bg-base-100/70 rounded-2xl border p-4 backdrop-blur">
                  <span className="text-primary text-xs font-black tracking-widest">
                    {item.step}
                  </span>
                  <p className="m-0 mt-2 text-sm font-bold">{item.title}</p>
                  <p className="text-base-content/55 m-0 mt-1 text-xs leading-5">
                    {item.description}
                  </p>
                </li>
              ))}
            </ol>
          </div>

          <GrabOrderPanel />
        </section>
      ) : (
        <section className="flex flex-col items-center gap-4 py-10 text-center">
          <h1 className="text-primary font-serif text-4xl font-bold tracking-tight">
            {title}
          </h1>
          <p className="text-base-content/60 max-w-xl text-sm leading-6">
            {description}
          </p>
        </section>
      )}

      <section
        aria-labelledby={showQuickOrder ? 'tools-heading' : undefined}
        className="pb-8">
        {showQuickOrder && (
          <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-primary m-0 text-xs font-bold tracking-widest uppercase">
                Decision tools
              </p>
              <h2
                id="tools-heading"
                className="m-0 mt-1 font-serif text-2xl font-bold tracking-tight">
                Pick a lane, then order.
              </h2>
            </div>
            <p className="text-base-content/55 m-0 max-w-md text-sm">
              Randomizers are fastest; wheels help when cuisine is the only
              question.
            </p>
          </div>
        )}
        <CourseGrid items={items} wide={showQuickOrder} />
      </section>
      {children}
    </div>
  </main>
);
