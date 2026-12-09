/**
 * Where Google Maps points for each location. Exact coordinates (latitude,longitude) are used where
 * the address alone lands in the wrong place. To get them: right-click the spot in Google Maps and
 * click the numbers at the top of the menu.
 */
// The Liberty Gaer Hub and The Coffee House are the same building.
export const GAER_MAP_QUERY = '51.57964,-3.02069';
export const RISCA_MAP_QUERY = 'Risca Scouts Hall, Hafod Y Bryn, Risca, NP11 6LL';

/** Link that opens Google Maps itself (used on the Plan Your Visit page). */
export const googleMapsUrl = (query: string) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
