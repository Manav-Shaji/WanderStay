import { CheckCircle2 } from "lucide-react";
import { formatRupees } from "../utils/format.js";

function BookingConfirmation({ booking, onClose }) {
  return (
    <div className="modal-layer">
      <section
        className="confirmation-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="confirmation-title"
      >
        <span className="travel-confirm-icon"><CheckCircle2 size={36} aria-hidden="true" /></span>
        <p className="eyebrow">Booking request received</p>
        <h2 id="confirmation-title">Simulated booking request saved</h2>
        <p>Status: Pending confirmation</p>
        <p>
          Reference: <strong>{booking.reference}</strong>
        </p>
        <p>
          {booking.hotel.name} · {booking.nights}{" "}
          {booking.nights === 1 ? "night" : "nights"} · {booking.roomType}
        </p>
        <p>Total: {formatRupees(booking.total)}</p>
        <p className="simulation-notice">
          Simulated booking, no real reservation is made.
        </p>
        <button className="button button-primary" type="button" onClick={onClose}>
          Back to stays
        </button>
      </section>
    </div>
  );
}

export default BookingConfirmation;
