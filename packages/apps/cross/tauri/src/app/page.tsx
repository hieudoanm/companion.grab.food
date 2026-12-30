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
    label: 'Food Randomizer',
    description: 'Fastest way to decide what to eat today',
    icon: PiHamburger,
    href: '/foods/randomizer/',
  },
  {
    label: 'Drink Randomizer',
    description: 'Pick a drink without scrolling endless menus',
    icon: PiWine,
    href: '/drinks/randomizer/',
  },
  {
    label: 'Snack Randomizer',
    description: 'Choose a snack or dessert in one spin',
    icon: PiCookie,
    href: '/snacks/randomizer/',
  },
  {
    label: 'Food Wheel',
    description: 'Start broader by spinning a cuisine first',
    icon: PiCircleNotch,
    href: '/foods/wheel/',
  },
  {
    label: 'Drink Wheel',
    description: 'Let the wheel choose a drink cuisine',
    icon: PiCircleNotch,
    href: '/drinks/wheel/',
  },
  {
    label: 'Snack Wheel',
    description: 'Pick a snack direction before narrowing down',
    icon: PiCircleNotch,
    href: '/snacks/wheel/',
  },
  {
    label: 'Food Dishes',
    description: 'Browse and search food dishes by cuisine',
    icon: PiListDashes,
    href: '/foods/dishes/',
  },
  {
    label: 'Drink Dishes',
    description: 'Browse and search drinks by cuisine',
    icon: PiListDashes,
    href: '/drinks/dishes/',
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
    heroHighlight="for GrabFood Vietnam"
    description="Decide what to eat in seconds, then jump straight into ordering from the localized GrabFood Vietnam storefront."
    items={[...APP_ITEMS, ...listSchedules().map(scheduleToCourseItem)]}
    showQuickOrder
  />
);

export default MobileHomePage;
