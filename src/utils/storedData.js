import hotelsData from "../data/hotels.js";
import { refreshStarterPhoto } from "../data/destinationPhotos.js";
import { loadStoredArray } from "./localStorage.js";

// Data loaded from localStorage must have the fields the UI needs.
function isValidHotel(hotel) {
  return (
    hotel !== null &&
    typeof hotel === "object" &&
    Number.isInteger(hotel.id) &&
    typeof hotel.name === "string" &&
    typeof hotel.city === "string" &&
    typeof hotel.location === "string" &&
    Number.isFinite(hotel.pricePerNight) &&
    Number.isFinite(hotel.rating) &&
    Number.isInteger(hotel.maxGuests) &&
    hotel.maxGuests > 0 &&
    Number.isInteger(hotel.availableRooms) &&
    hotel.availableRooms >= 0 &&
    Array.isArray(hotel.amenities) &&
    Array.isArray(hotel.roomTypes)
  );
}

export function isValidUser(user) {
  return (
    user !== null &&
    typeof user === "object" &&
    typeof user.fullName === "string" &&
    typeof user.email === "string" &&
    typeof user.password === "string" &&
    ["admin", "seller", "guest"].includes(user.role) &&
    ["Active", "Inactive"].includes(user.status)
  );
}

export function isValidBooking(booking) {
  return (
    booking !== null &&
    typeof booking === "object" &&
    typeof booking.reference === "string" &&
    booking.hotel !== null &&
    typeof booking.hotel === "object" &&
    typeof booking.email === "string"
  );
}

export function loadHotels() {
  return loadStoredArray("wanderstay-hotels", hotelsData, isValidHotel).map(
    (hotel) => ({
      ...refreshStarterPhoto(hotel),
      featured: Boolean(hotel.featured),
      isAvailable: hotel.isAvailable !== false,
    }),
  );
}
