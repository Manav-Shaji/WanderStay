import { useState } from "react";
import TravelHero from "./TravelHero.jsx";
import DestinationSection from "./DestinationSection.jsx";
import EmptyState from "./EmptyState.jsx";
import FilterPanel from "./FilterPanel.jsx";
import HotelCard from "./HotelCard.jsx";
import ListingStats from "./ListingStats.jsx";
import SearchPanel from "./SearchPanel.jsx";

const INITIAL_FILTERS = {
  search: "",
  category: "All",
  minimumRating: "0",
  amenity: "All",
  minimumPrice: "",
  maximumPrice: "",
  guestCount: "1",
  sortBy: "recommended",
  showFavoritesOnly: false,
};

// This function loads saved favourite ids while reporting invalid browser storage.
function loadFavoriteIds() {
  try {
    const savedFavorites = localStorage.getItem("wanderstay-favourites");
    const parsedFavorites = savedFavorites ? JSON.parse(savedFavorites) : [];
    if (Array.isArray(parsedFavorites)) {
      return parsedFavorites.filter((hotelId) => Number.isInteger(hotelId));
    }
    console.error("Saved favourites were not a list of hotel ids.");
  } catch (error) {
    console.error("Could not read saved favourites.", error);
  }
  return [];
}

// This function checks whether one hotel matches every selected filter.
function hotelMatchesFilters(hotel, filters, favoriteIds, priceRangeError) {
  const searchText = filters.search.trim().toLowerCase();
  const matchesSearch =
    hotel.city.toLowerCase().includes(searchText) ||
    hotel.location.toLowerCase().includes(searchText);
  const matchesCategory = filters.category === "All" || hotel.category === filters.category;
  const matchesRating = hotel.rating >= Number(filters.minimumRating);
  const matchesAmenity = filters.amenity === "All" || hotel.amenities.includes(filters.amenity);
  const matchesMinimumPrice =
    filters.minimumPrice === "" || hotel.pricePerNight >= Number(filters.minimumPrice);
  const matchesMaximumPrice =
    filters.maximumPrice === "" || hotel.pricePerNight <= Number(filters.maximumPrice);
  const matchesGuestCount = hotel.maxGuests >= Number(filters.guestCount);
  const matchesFavorite = !filters.showFavoritesOnly || favoriteIds.includes(hotel.id);

  return (
    !priceRangeError &&
    matchesSearch &&
    matchesCategory &&
    matchesRating &&
    matchesAmenity &&
    matchesMinimumPrice &&
    matchesMaximumPrice &&
    matchesGuestCount &&
    matchesFavorite
  );
}

// This function applies the selected sort order to two hotels.
function compareHotels(firstHotel, secondHotel, sortBy) {
  if (sortBy === "price-low") {
    return firstHotel.pricePerNight - secondHotel.pricePerNight;
  }
  if (sortBy === "price-high") {
    return secondHotel.pricePerNight - firstHotel.pricePerNight;
  }
  if (sortBy === "rating-high") {
    return secondHotel.rating - firstHotel.rating;
  }
  if (sortBy === "rating-low") {
    return firstHotel.rating - secondHotel.rating;
  }
  if (sortBy === "name") {
    return firstHotel.name.localeCompare(secondHotel.name);
  }
  return firstHotel.id - secondHotel.id;
}

// This function returns a fresh, filtered and sorted list for the current render.
function getSortedHotels(hotels, filters, favoriteIds, priceRangeError) {
  return hotels
    .filter((hotel) =>
      hotelMatchesFilters(hotel, filters, favoriteIds, priceRangeError),
    )
    .sort((firstHotel, secondHotel) =>
      compareHotels(firstHotel, secondHotel, filters.sortBy),
    );
}

// This function explains when a minimum price is higher than its maximum.
function getPriceRangeError(filters) {
  if (
    filters.minimumPrice !== "" &&
    filters.maximumPrice !== "" &&
    Number(filters.minimumPrice) > Number(filters.maximumPrice)
  ) {
    return "Minimum price cannot be greater than maximum price.";
  }
  return "";
}

// Both featured and filtered stays use the same cards.
function HotelGrid({ hotels, favoriteIds, onToggleFavorite, onOpenDetails, onBook }) {
  return (
    <div className="hotel-grid">
      {hotels.map((hotel) => (
        <HotelCard
          key={hotel.id}
          hotel={hotel}
          isFavorite={favoriteIds.includes(hotel.id)}
          onToggleFavorite={onToggleFavorite}
          onOpenDetails={onOpenDetails}
          onBook={onBook}
        />
      ))}
    </div>
  );
}

// This component shows either matching cards or the friendly empty state.
function HotelResults({
  visibleHotels,
  matchingCount,
  favoriteIds,
  onToggleFavorite,
  onOpenDetails,
  onBook,
  onLoadMore,
  onReset,
}) {
  if (visibleHotels.length === 0) {
    return <EmptyState onReset={onReset} />;
  }

  return (
    <>
      <HotelGrid
        hotels={visibleHotels}
        favoriteIds={favoriteIds}
        onToggleFavorite={onToggleFavorite}
        onOpenDetails={onOpenDetails}
        onBook={onBook}
      />
      {visibleHotels.length < matchingCount && (
        <button
          className="button button-outline load-more"
          type="button"
          onClick={onLoadMore}
        >
          Load more stays
        </button>
      )}
    </>
  );
}

function HotelList({
  hotels,
  checkIn,
  checkOut,
  todayDate,
  dateValidationError,
  onDateChange,
  onResetDates,
  onOpenDetails,
  onBook,
  onActionMessage,
}) {
  const categories = ["All", ...new Set(hotels.map((hotel) => hotel.category))];
  const amenities = [
    "All",
    ...new Set(hotels.flatMap((hotel) => hotel.amenities)),
  ];
  const [filters, setFilters] = useState(INITIAL_FILTERS);
  const [favoriteIds, setFavoriteIds] = useState(loadFavoriteIds);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [visibleCount, setVisibleCount] = useState(9);
  const [favoriteStorageError, setFavoriteStorageError] = useState("");

  const priceRangeError = getPriceRangeError(filters);
  const sortedHotels = getSortedHotels(
    hotels,
    filters,
    favoriteIds,
    priceRangeError,
  );
  const visibleHotels = sortedHotels.slice(0, visibleCount);
  const featuredHotels = hotels.filter((hotel) => hotel.featured);
  const heroStay = featuredHotels[0] || hotels[0];
  const destinations = [...new Set(hotels.map(hotel => hotel.city))];
  const [showAllDestinations, setShowAllDestinations] = useState(false);
  const hasFilters = Object.keys(INITIAL_FILTERS).some(
    (key) => filters[key] !== INITIAL_FILTERS[key],
  );

  // Every filter change starts the stay list from its first nine results.
  const updateFilter = (name, value) => {
    setFilters((previous) => ({ ...previous, [name]: value }));
    setVisibleCount(9);
  };

  const chooseDestination = (city) => {
    updateFilter("search", city);
    document.getElementById("available-stays")?.scrollIntoView({ behavior: "smooth" });
  };

  // This handler saves a filter input and resets the load-more count.
  const handleFilterChange = (event) => {
    const { name, type, value, checked } = event.target;
    const filterValue = type === "checkbox" ? checked : value;
    updateFilter(name, filterValue);
  };

  // This handler restores every filter and both dates to their starting values.
  const handleResetFilters = () => {
    setFilters({ ...INITIAL_FILTERS });
    setVisibleCount(9);
    setFiltersOpen(false);
    onResetDates();
  };

  // This handler saves a favourite toggle to state and browser storage.
  const handleFavoriteToggle = (hotelId) => {
    const alreadyFavorite = favoriteIds.includes(hotelId);
    let nextFavoriteIds;

    if (alreadyFavorite) {
      nextFavoriteIds = favoriteIds.filter((savedId) => savedId !== hotelId);
    } else {
      nextFavoriteIds = [...favoriteIds, hotelId];
    }
    const hotel = hotels.find((item) => item.id === hotelId);
    setFavoriteIds(nextFavoriteIds);
    try {
      localStorage.setItem(
        "wanderstay-favourites",
        JSON.stringify(nextFavoriteIds),
      );
      setFavoriteStorageError("");
    } catch (error) {
      console.error("Could not save favourites.", error);
      setFavoriteStorageError("Your favourites could not be saved in this browser.");
    }
    if (hotel) {
      onActionMessage(
        nextFavoriteIds.includes(hotelId)
          ? `${hotel.name} added to favourites.`
          : `${hotel.name} removed from favourites.`,
      );
    }
  };

  // This handler opens and closes the mobile filter panel.
  const handleToggleFilters = () => {
    setFiltersOpen(!filtersOpen);
  };

  // This handler shows the next group of nine hotels.
  const handleLoadMore = () => {
    setVisibleCount(visibleCount + 9);
  };

  return (
    <section
      className="listing-section section-container"
      id="stays"
      tabIndex="-1"
    >
      <TravelHero hotel={heroStay} onOpenDetails={onOpenDetails} />
      <SearchPanel
        search={filters.search}
        checkIn={checkIn}
        checkOut={checkOut}
        todayDate={todayDate}
        dateValidationError={dateValidationError}
        filtersOpen={filtersOpen}
        onChange={handleFilterChange}
        onDateChange={onDateChange}
        onToggleFilters={handleToggleFilters}
      />
      <FilterPanel
        filters={filters}
        categories={categories}
        amenities={amenities}
        priceRangeError={priceRangeError}
        isOpen={filtersOpen}
        onChange={handleFilterChange}
        onReset={handleResetFilters}
      />
      <div className="travel-category-tabs nav nav-pills" aria-label="Stay type">
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            className={`nav-link ${filters.category === category ? "active" : ""}`}
            aria-pressed={filters.category === category}
            onClick={() => updateFilter("category", category)}
          >
            {category === "All" ? "All stays" : category}
          </button>
        ))}
      </div>
      {!hasFilters && (
        <>
          <DestinationSection
            hotels={hotels}
            destinations={destinations}
            showAll={showAllDestinations}
            onToggleAll={() => setShowAllDestinations(!showAllDestinations)}
            onChoose={chooseDestination}
          />
          {featuredHotels.length > 0 && (
            <section className="featured-section" aria-labelledby="featured-heading">
              <div className="section-heading">
                <div>
                  <p className="eyebrow">A few guest favourites</p>
                  <h2 id="featured-heading">Featured stays</h2>
                </div>
              </div>
              <HotelGrid
                hotels={featuredHotels.slice(0, 3)}
                favoriteIds={favoriteIds}
                onToggleFavorite={handleFavoriteToggle}
                onOpenDetails={onOpenDetails}
                onBook={onBook}
              />
            </section>
          )}
        </>
      )}
      <ListingStats totalHotels={hotels.length} visibleHotels={sortedHotels} />
      {favoriteStorageError && (
        <p className="field-error" role="alert" aria-live="polite">
          {favoriteStorageError}
        </p>
      )}
      <div id="available-stays" className="results-heading" aria-live="polite">
        <h2>Available stays</h2>
        <p>
          Showing {visibleHotels.length} of {sortedHotels.length} matching stays
        </p>
      </div>
      <HotelResults
        visibleHotels={visibleHotels}
        matchingCount={sortedHotels.length}
        favoriteIds={favoriteIds}
        onToggleFavorite={handleFavoriteToggle}
        onOpenDetails={onOpenDetails}
        onBook={onBook}
        onLoadMore={handleLoadMore}
        onReset={handleResetFilters}
      />
    </section>
  );
}

export default HotelList;
