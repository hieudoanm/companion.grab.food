import type { Metadata, NextPage } from 'next';
import {
  PiCircleNotch,
  PiCookie,
  PiHamburger,
  PiListDashes,
  PiWine,
} from 'react-icons/pi';
import {
  HomeTemplate,
  scheduleToCourseItem,
  type CourseItem,
} from '@/components/templates/HomeTemplate';
import { listSchedules } from '@/data';

export const metadata: Metadata = {
  alternates: { canonical: '/' },
};

const APP_ITEMS: CourseItem[] = [
  {
    label: 'Food Wheel',
    description: 'Spin to pick a cuisine to eat from',
    icon: PiCircleNotch,
    href: '/foods/wheel/',
  },
  {
    label: 'Food Randomizer',
    description: 'Spin the reel to pick what to eat today',
    icon: PiHamburger,
    href: '/foods/randomizer/',
  },
  {
    label: 'Food Dishes',
    description: 'Browse and search food dishes by cuisine',
    icon: PiListDashes,
    href: '/foods/dishes/',
  },
  {
    label: 'Drink Wheel',
    description: 'Spin to pick a cuisine to drink from',
    icon: PiCircleNotch,
    href: '/drinks/wheel/',
  },
  {
    label: 'Drink Randomizer',
    description: 'Spin the reel to pick what to drink today',
    icon: PiWine,
    href: '/drinks/randomizer/',
  },
  {
    label: 'Drink Dishes',
    description: 'Browse and search drinks by cuisine',
    icon: PiListDashes,
    href: '/drinks/dishes/',
  },
  {
    label: 'Snack Wheel',
    description: 'Spin to pick a cuisine for a snack',
    icon: PiCircleNotch,
    href: '/snacks/wheel/',
  },
  {
    label: 'Snack Randomizer',
    description: 'Spin the reel to pick a snack or dessert',
    icon: PiCookie,
    href: '/snacks/randomizer/',
  },
  {
    label: 'Snack Dishes',
    description: 'Browse and search snacks by cuisine',
    icon: PiListDashes,
    href: '/snacks/dishes/',
  },
];

const MobileHomePage: NextPage = () => (
  <HomeTemplate
    title="Grab Food Companion"
    description="Wheels, randomizers, dish lists and weekly dining schedules."
    items={[...APP_ITEMS, ...listSchedules().map(scheduleToCourseItem)]}
  />
);

export default MobileHomePage;
