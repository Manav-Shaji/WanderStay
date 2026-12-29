export const BOOKING_STATUSES = ["PENDING", "CONFIRMED", "COMPLETED", "CANCELLED"];

// Older simulations were confirmed immediately, before status tracking was added.
export function getBookingStatus(booking) {
  return BOOKING_STATUSES.includes(booking.status) ? booking.status : "CONFIRMED";
}

export function canManageHotel(user, hotel) {
  if (!user || !hotel) return false;
  if (user.role === "admin") return true;
  if (user.role === "seller") return hotel.sellerEmail === user.email;
  return false;
}

// The hotel snapshot keeps the original host even after listings change.
export function canManageBooking(user, booking) {
  return canManageHotel(user, booking?.hotel);
}

export function isOwnBooking(user, booking) {
  // Older bookings did not have an accountEmail field.
  const accountEmail = booking.accountEmail === undefined ? booking.email : booking.accountEmail;
  if (!user || !accountEmail) return false;
  return accountEmail.trim().toLowerCase() === user.email;
}

export function canChangeBookingStatus(booking) {
  return !["COMPLETED", "CANCELLED"].includes(getBookingStatus(booking));
}

export function changeBookingStatus(booking, status) {
  if (!BOOKING_STATUSES.includes(status) ||
      !canChangeBookingStatus(booking) ||
      getBookingStatus(booking) === status) {
    return booking;
  }
  return {
    ...booking,
    status,
    statusHistory: [
      ...(booking.statusHistory || []),
      { status, date: new Date().toISOString() },
    ],
  };
}
