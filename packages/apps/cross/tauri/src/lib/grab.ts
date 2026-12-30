// Builds a GrabFood search link for a dish/drink/snack name.
//
// food.grab.com is a registered universal-link host for the Grab app, so on
// mobile with Grab installed the link opens the app. These links use the
// localized Vietnam storefront directly instead of waiting for geo-redirects.
export const GRAB_FOOD_HOME_URL = 'https://food.grab.com/vn/vi/';

export const grabFoodSearchUrl = (query: string): string =>
  `${GRAB_FOOD_HOME_URL}restaurants?search=${encodeURIComponent(query)}`;
