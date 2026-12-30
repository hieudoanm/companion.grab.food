'use client';

import type { FC } from 'react';
import { Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import type { Food } from '@/data';
import { FoodRandomizer } from '@/components/organisms/Randomizer';
import { BackLink } from '@/components/molecules/BackLink';

interface RandomizerTemplateProps {
  basePath: string;
  items: Food[];
  optionsMap: Record<string, string[]>;
  title: string;
  blurb: string;
  unitLabel: string;
}

const RandomizerContent: FC<RandomizerTemplateProps> = ({
  basePath,
  items,
  optionsMap,
  title,
  blurb,
  unitLabel,
}) => {
  const searchParams = useSearchParams();
  const router = useRouter();
  const initialCountry = searchParams.get('country') ?? 'all';

  const handleCountryChange = (value: string) => {
    router.replace(value === 'all' ? basePath : `${basePath}?country=${value}`);
  };

  return (
    <FoodRandomizer
      items={items}
      optionsMap={optionsMap}
      title={title}
      blurb={blurb}
      unitLabel={unitLabel}
      initialCountry={initialCountry}
      onCountryChange={handleCountryChange}
    />
  );
};

export const RandomizerTemplate: FC<RandomizerTemplateProps> = (props) => (
  <main className="relative isolate flex min-h-dvh flex-col items-center overflow-hidden px-4 py-6 sm:px-6">
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <div className="bg-primary/10 absolute -top-24 -left-24 h-72 w-72 rounded-full blur-3xl" />
      <div className="bg-accent/10 absolute -right-32 -bottom-32 h-96 w-96 rounded-full blur-3xl" />
    </div>
    <div className="flex w-full max-w-2xl flex-1 flex-col justify-center gap-5 py-4">
      <BackLink />
      <section className="border-base-content/10 bg-base-100/85 shadow-primary/5 rounded-[2rem] border px-4 py-8 shadow-2xl backdrop-blur sm:px-8">
        <Suspense fallback={null}>
          <RandomizerContent {...props} />
        </Suspense>
      </section>
    </div>
  </main>
);
