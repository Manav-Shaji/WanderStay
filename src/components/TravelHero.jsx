import { ArrowRight, Compass, MapPin } from "lucide-react";
import { getDestinationPhoto } from "../data/destinationPhotos.js";

function TravelHero({ hotel, onOpenDetails }) {
  const photo = hotel ? getDestinationPhoto(hotel.city) : null;
  return (
    <section className="travel-hero" aria-labelledby="home">
      {hotel && (
        <img className="travel-hero-image" src={photo?.image || hotel.image} alt="" fetchPriority="high" decoding="async" />
      )}
      <div className="travel-hero-copy">
        <span className="travel-hero-kicker"><Compass size={17} aria-hidden="true" /> DISCOVER INDIA, YOUR WAY</span>
        <h1 id="home">Somewhere special awaits.</h1>
        <p>From coastal escapes to mountain retreats, find a place that feels like yours.</p>
        <a className="button travel-hero-button" href="#available-stays">Find your stay <ArrowRight size={17} aria-hidden="true" /></a>
      </div>
      {hotel && (
        <button type="button" className="travel-feature-label" onClick={() => onOpenDetails(hotel)}>
          <MapPin size={18} aria-hidden="true" />
          <span>
            <small>{photo ? `Destination photo · ${photo.landmark}` : "Featured escape"}</small>
            <strong>{hotel.city} · {hotel.name}</strong>
          </span>
          <ArrowRight size={17} aria-hidden="true" />
        </button>
      )}
    </section>
  );
}

export default TravelHero;
