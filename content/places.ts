/** Places Tito has worked from. Only real places; the home hides the section until there are two. */
export interface Place {
  readonly city: string;
  readonly country: string;
  readonly lat: number;
  readonly lng: number;
  /** Path under /public. */
  readonly photo: string;
  readonly photos?: string;
}

export const MIN_PLACES = 2;

// TODO(tito): add 2–4 cities, each with one photo in public/images/places/.
export const places: readonly Place[] = [];

// TODO(tito): add the next stops.
export const nextStops: readonly string[] = [];

export function formatCoordinates({ lat, lng }: Pick<Place, "lat" | "lng">): string {
  const axis = (value: number, positive: string, negative: string) =>
    `${Math.abs(value).toFixed(4)}° ${value >= 0 ? positive : negative}`;
  return `${axis(lat, "N", "S")}, ${axis(lng, "E", "W")}`;
}
