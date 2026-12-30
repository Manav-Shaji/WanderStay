import { ArrowRight, Heart, MapPin, Star, Users } from "lucide-react";
import { formatRupees } from "../utils/format.js";
import { getPhotoLandmark, getIllustrativeStayPhoto, isIllustrativeStayPhoto } from "../data/destinationPhotos.js";

const FALLBACK_IMAGE =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 800 500'%3E%3Crect width='800' height='500' fill='%23efe5f0'/%3E%3Ctext x='400' y='260' text-anchor='middle' fill='%235a465c' font-family='Arial' font-size='28'%3EImage unavailable%3C/text%3E%3C/svg%3E";

function HotelCard({
  hotel,
  isFavorite,
  onToggleFavorite,
  onOpenDetails,
  onBook,
}) {
  // This fallback keeps a broken external photo from leaving an empty card.
  const handleImageError = (event) => {
    const fallback = getIllustrativeStayPhoto(hotel) || FALLBACK_IMAGE;
    if (event.currentTarget.getAttribute("src") !== fallback) {
      event.currentTarget.src = fallback;
      event.currentTarget.alt = "Illustrative accommodation image";
    } else if (fallback !== FALLBACK_IMAGE) {
      event.currentTarget.src = FALLBACK_IMAGE;
    }
  };

  // This handler changes the favourite state for this hotel's id.
  const handleFavoriteClick = () => {
    onToggleFavorite(hotel.id);
  };

  // This handler opens the booking form for this hotel.
  const handleBookClick = () => {
    onBook(hotel);
  };

  // This handler opens the details view for the card's hotel.
  const handleDetailsClick = () => {
    onOpenDetails(hotel);
  };

  const landmark = getPhotoLandmark(hotel);
  const illustrativePhoto = isIllustrativeStayPhoto(hotel);
  const imageSource = hotel.image || getIllustrativeStayPhoto(hotel) || FALLBACK_IMAGE;
  const canBook = hotel.isAvailable && hotel.availableRooms > 0;
  const favoriteAction = isFavorite ? "Remove" : "Add";
  const favoriteDirection = isFavorite ? "from" : "to";
  return (
    <article className="hotel-card card">
      <div className="hotel-image-wrap">
        <button className="hotel-photo-button" type="button" onClick={handleDetailsClick} aria-label={`View ${hotel.name} details`}>
          <img src={imageSource} alt={illustrativePhoto ? "Illustrative accommodation image" : ""} loading="lazy" onError={handleImageError} decoding="async" />
        </button>
        <button
          className={`favorite-button${isFavorite ? " is-favorite" : ""}`}
          type="button"
          aria-label={`${favoriteAction} ${hotel.name} ${favoriteDirection} favourites`}
          aria-pressed={isFavorite}
          onClick={handleFavoriteClick}
        >
          <Heart size={20} fill={isFavorite ? "currentColor" : "none"} aria-hidden="true" />
        </button>
        <span className="category-label badge">{hotel.category}</span>
        {landmark && <span className="hotel-landmark-label">Destination · {landmark}</span>}
        {!landmark && illustrativePhoto && <span className="hotel-landmark-label">Illustrative stay</span>}
      </div>
      <div className="hotel-card-content">
        <div className="hotel-card-heading">
          <div>
            <h3>{hotel.name}</h3>
            <p className="hotel-location">
              <MapPin size={14} aria-hidden="true" /> {hotel.city} <span aria-hidden="true">·</span> {hotel.location}
            </p>
          </div>
          <span className="rating-label" aria-label={`Rated ${hotel.rating} out of 5`}>
            <Star size={14} fill="currentColor" aria-hidden="true" /> {hotel.rating}
          </span>
        </div>
        <div className="amenity-labels" aria-label="Amenities">
          {hotel.amenities.slice(0, 3).map((amenity) => (
            <span className="amenity-label badge" key={amenity}>
              {amenity}
            </span>
          ))}
          {hotel.amenities.length > 3 && (
            <span className="amenity-label">+{hotel.amenities.length - 3}</span>
          )}
        </div>
        <div className="hotel-card-bottom">
          <p className="hotel-price">
            <strong>{formatRupees(hotel.pricePerNight)}</strong>
            <span> / night</span>
          </p>
          <span className="review-count"><Users size={14} aria-hidden="true" /> Up to {hotel.maxGuests} · {hotel.reviewCount} reviews</span>
        </div>
        <div className="hotel-card-actions">
          <button
            className="button button-outline"
            type="button"
            onClick={handleDetailsClick}
          >
            View details
          </button>
          <button
            className="button button-primary"
            type="button"
            disabled={!hotel.isAvailable || hotel.availableRooms === 0}
            onClick={handleBookClick}
          >
            {canBook ? "Choose stay" : "Unavailable"} {canBook && <ArrowRight size={16} aria-hidden="true" />}
          </button>
        </div>
      </div>
    </article>
  );
}

export default HotelCard;
