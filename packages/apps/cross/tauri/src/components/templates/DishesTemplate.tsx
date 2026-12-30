import type { FC } from 'react';
import { CuisineList } from '@/components/organisms/List';
import { BackLink } from '@/components/molecules/BackLink';
import type { ListKind } from '@/components/organisms/List';

interface DishesTemplateProps {
  blurb: string;
  kind: ListKind;
  title: string;
}

export const DishesTemplate: FC<DishesTemplateProps> = ({
  blurb,
  kind,
  title,
}) => (
  <main className="relative isolate flex min-h-dvh flex-col items-center overflow-hidden px-4 py-6 sm:px-6">
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <div className="bg-primary/10 absolute -top-24 -left-24 h-72 w-72 rounded-full blur-3xl" />
      <div className="bg-accent/10 absolute -right-32 -bottom-32 h-96 w-96 rounded-full blur-3xl" />
    </div>
    <div className="flex w-full max-w-4xl flex-1 flex-col items-center gap-6 py-4">
      <BackLink />
      <div className="text-center">
        <p className="bg-primary/10 text-primary inline-flex items-center rounded-full px-3 py-1 text-xs font-bold tracking-widest uppercase">
          Browse and order
        </p>
        <h1 className="text-primary mt-3 font-serif text-3xl font-bold tracking-tight">
          {title}
        </h1>
        <p className="text-base-content/60 mt-2 max-w-xl text-sm leading-6">
          {blurb}
        </p>
      </div>
      <CuisineList kind={kind} />
    </div>
  </main>
);
