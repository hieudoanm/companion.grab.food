import type { FC } from 'react';
import { CuisineWheel } from '@/components/organisms/Wheel';
import { BackLink } from '@/components/molecules/BackLink';

interface WheelTemplateProps {
  blurb: string;
  randomizerBasePath?: string;
  title: string;
}

export const WheelTemplate: FC<WheelTemplateProps> = ({
  blurb,
  randomizerBasePath,
  title,
}) => (
  <main className="relative isolate flex min-h-dvh flex-col items-center overflow-hidden px-4 py-6 sm:px-6">
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <div className="bg-primary/10 absolute -top-24 -left-24 h-72 w-72 rounded-full blur-3xl" />
      <div className="bg-accent/10 absolute -right-32 -bottom-32 h-96 w-96 rounded-full blur-3xl" />
    </div>
    <div className="flex w-full max-w-xl flex-1 flex-col justify-center gap-5 py-4">
      <BackLink />
      <section className="border-base-content/10 bg-base-100/85 shadow-primary/5 flex flex-col items-center gap-6 rounded-[2rem] border px-4 py-8 shadow-2xl backdrop-blur sm:px-8">
        <div className="text-center">
          <h1 className="text-primary font-serif text-3xl font-bold tracking-tight">
            {title}
          </h1>
          <p className="text-base-content/60 mt-2 text-sm leading-6">{blurb}</p>
        </div>
        <CuisineWheel randomizerBasePath={randomizerBasePath} />
      </section>
    </div>
  </main>
);
