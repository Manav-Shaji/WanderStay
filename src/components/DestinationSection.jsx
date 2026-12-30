import { MapPin } from "lucide-react";
import { getDestinationPhoto } from "../data/destinationPhotos.js";

function DestinationSection({ hotels, destinations, showAll, onToggleAll, onChoose }) {
  const visibleDestinations = showAll ? destinations : destinations.slice(0, 6);
  return (
    <section className="travel-destinations" aria-labelledby="destination-heading">
      <div className="section-heading">
        <div><p className="eyebrow">WHERE TO NEXT?</p><h2 id="destination-heading">Explore destinations</h2></div>
        <span>Find your perfect city escape.</span>
      </div>
      <div className="travel-destination-grid">
        {visibleDestinations.map((city) => {
          const stays = hotels.filter((hotel) => hotel.city === city);
          const photo = getDestinationPhoto(city);
          return (
            <button type="button" className="travel-destination card" key={city} onClick={() => onChoose(city)}>
              <img src={photo?.thumbnail || photo?.image || stays[0].image} alt="" loading="lazy" decoding="async" />
              <span>
                <strong><MapPin size={15} aria-hidden="true" /> {city}</strong>
                {photo && <small className="destination-landmark">{photo.landmark}</small>}
                <small>{stays.length} {stays.length === 1 ? "stay" : "stays"}</small>
              </span>
            </button>
          );
        })}
      </div>
      {destinations.length > 6 && (
        <button type="button" className="button button-outline destination-more" aria-expanded={showAll} onClick={onToggleAll}>
          {showAll ? "Show fewer destinations" : `Explore all ${destinations.length} destinations`}
        </button>
      )}
    </section>
  );
}

export default DestinationSection;
