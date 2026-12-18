import { HOME_COPY } from "../../../content/home";
import { formatCoordinates, MIN_PLACES, nextStops, places } from "../../../content/places";

export default function PlacesSection() {
  if (places.length < MIN_PLACES) return null;
  const { places: copy } = HOME_COPY;
  return (
    <section className="home-section" aria-labelledby="home-places-title">
      <div className="home-wrap">
        <p className="log">{copy.log}</p>
        <h2 id="home-places-title">{copy.heading}</h2>
        <ul className="home-places" data-reveal>
          {places.map((place) => (
            <li key={place.city}>
              {/* eslint-disable-next-line @next/next/no-img-element -- local photo with fixed box */}
              <img src={place.photo} alt={copy.photoAlt(place.city, place.country)} loading="lazy" width={640} height={416} />
              <div>
                <h3>{place.city}, {place.country}</h3>
                <code>{formatCoordinates(place)}</code>
                {place.photos ? <a href={place.photos} target="_blank" rel="noreferrer">{copy.viewPhotos}</a> : null}
              </div>
            </li>
          ))}
        </ul>
        {nextStops.length ? (
          <div className="home-next">
            <span className="log">{copy.nextStops} →</span>
            <ul className="home-tags">{nextStops.map((stop) => <li key={stop}>{stop}</li>)}</ul>
          </div>
        ) : null}
      </div>
    </section>
  );
}
