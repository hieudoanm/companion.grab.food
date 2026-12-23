// Builds a GrabFood search link for a dish/drink/snack name.
//
// food.grab.com is a registered universal-link host for the Grab app, so on
// mobile with Grab installed the link opens the app; Grab geo-redirects
// /restaurants to the user's market (/{cc}/{lang}/restaurants) and preserves
// the `search` param. Without the app it lands on the GrabFood web search.
export const grabFoodSearchUrl = (query: string): string =>
  `https://food.grab.com/restaurants?search=${encodeURIComponent(query)}`;
