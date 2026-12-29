import { formatRupees } from "../utils/format.js";
import { getBookingStatus, canChangeBookingStatus } from "../utils/bookings.js";

// This component displays one saved simulation and handles its cancel button.
function SavedBooking({ booking, onCancel }) {
  // This handler cancels only the booking shown in this article.
  const handleCancelClick = () => {
    onCancel(booking.reference);
  };

  return (
    <article className="saved-booking">
      <div>
        <p className="eyebrow">{booking.reference}</p>
        <h3>{booking.hotel.name}</h3>
        <p>
          {booking.checkIn} to {booking.checkOut} · {booking.numberOfGuests}{" "}
          {booking.numberOfGuests === 1 ? "guest" : "guests"}
        </p>
        <p>
          {booking.roomType} · {booking.nights} nights · {formatRupees(booking.total)}
        </p>
        <p>Status: <strong>{getBookingStatus(booking)}</strong></p>
        <details className="booking-details">
          <summary>View booking details</summary>
          <p>Guest: {booking.guestName}</p>
          <p>Email: {booking.email}</p>
          <p>Phone: {booking.phone}</p>
          <p>Room price: {formatRupees(booking.base || 0)}</p>
          <p>Discount: {formatRupees(booking.discount || 0)} · Tax: {formatRupees(booking.tax || 0)}</p>
          <p>Total: {formatRupees(booking.total)}</p>
          {booking.statusHistory?.length > 0 && (
            <>
              <p><strong>Status history</strong></p>
              {booking.statusHistory.map((entry, index) => (
                <p key={index}>{entry.status} · {new Date(entry.date).toLocaleString("en-IN")}</p>
              ))}
            </>
          )}
        </details>
      </div>
      {canChangeBookingStatus(booking) && (
        <button
          className="button button-outline"
          type="button"
          aria-label={`Cancel simulated booking ${booking.reference}`}
          onClick={handleCancelClick}
        >
          Cancel
        </button>
      )}
    </article>
  );
}

function MyBookings({ bookings, onCancel }) {
  return (
    <section className="my-bookings section-container" id="my-bookings">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Your saved plans</p>
          <h2>My bookings</h2>
        </div>
        <p>These are saved simulations, not hotel reservations.</p>
      </div>
      {bookings.length === 0 ? (
        <p className="no-bookings">Your simulated bookings will appear here.</p>
      ) : (
        <div className="booking-list">
          {/* Each saved simulation has its own cancel action. */}
          {bookings.map((booking) => (
            <SavedBooking
              key={booking.reference}
              booking={booking}
              onCancel={onCancel}
            />
          ))}
        </div>
      )}
      <p className="simulation-notice">
        Simulated booking, no real reservation is made.
      </p>
    </section>
  );
}

export default MyBookings;
