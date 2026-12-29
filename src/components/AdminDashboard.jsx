import { useState } from "react";
import HotelEditor from "./HotelEditor.jsx";
import { formatRupees } from "../utils/format.js";
import {
  BOOKING_STATUSES,
  canManageHotel,
  canManageBooking,
  getBookingStatus,
  canChangeBookingStatus,
} from "../utils/bookings.js";

// The role affects the dashboard title, but every route keeps its own page heading.
function getDashboardHeading(view, isAdmin) {
  if (view === "stays") return "Manage stays";
  if (view === "bookings") return "Received bookings";
  if (view === "users") return "Manage accounts";
  return isAdmin ? "Admin dashboard" : "Host dashboard";
}

function StaySummary({ visibleHotels, availableRooms, receivedBookings, pendingCount, bookingValue, lowRoomHotels }) {
  return (
    <section className="dashboard-stats" aria-label="Stay summary">
      <article className="dashboard-stat">
        <strong>{visibleHotels.length}</strong>
        <span>Stays listed</span>
      </article>
      <article className="dashboard-stat">
        <strong>{availableRooms}</strong>
        <span>Rooms in listing data</span>
      </article>
      <article className="dashboard-stat">
        <strong>{receivedBookings.length}</strong>
        <span>Received bookings</span>
      </article>
      <article className="dashboard-stat">
        <strong>{pendingCount}</strong>
        <span>Pending bookings</span>
      </article>
      <article className="dashboard-stat">
        <strong>{formatRupees(bookingValue)}</strong>
        <span>Active simulated booking value</span>
      </article>
      <article className="dashboard-stat">
        <strong>{lowRoomHotels.length}</strong>
        <span>Stays with 2 or fewer rooms</span>
      </article>
    </section>
  );
}

function ReceivedBookings({ receivedBookings, onBookingStatus }) {
  return (
    <section className="admin-section" aria-labelledby="received-bookings-heading">
      <div className="section-heading admin-section-heading">
        <div>
          <p className="eyebrow">Booking activity</p>
          <h2 id="received-bookings-heading">Received bookings</h2>
        </div>
        <p>{receivedBookings.length} bookings</p>
      </div>
      {receivedBookings.length === 0 ? (
        <p className="no-bookings">No received bookings yet.</p>
      ) : (
        <div className="table-scroll">
          <table className="admin-table">
            <thead>
              <tr>
                <th scope="col">Reference</th>
                <th scope="col">Stay</th>
                <th scope="col">Guest</th>
                <th scope="col">Dates</th>
                <th scope="col">Room / guests</th>
                <th scope="col">Total</th>
                <th scope="col">Status</th>
              </tr>
            </thead>
            <tbody>
              {receivedBookings.map((booking) => (
                <tr key={booking.reference}>
                  <td>{booking.reference}</td>
                  <td>{booking.hotel.name}</td>
                  <td>{booking.guestName}<br /><small>{booking.email}</small></td>
                  <td>{booking.checkIn} to {booking.checkOut}</td>
                  <td>{booking.roomType} · {booking.numberOfGuests}</td>
                  <td>{formatRupees(booking.total)}</td>
                  <td>
                    <select
                      aria-label={`Update booking status for ${booking.reference}`}
                      value={getBookingStatus(booking)}
                      disabled={!canChangeBookingStatus(booking)}
                      onChange={(event) => onBookingStatus(booking.reference, event.target.value)}
                    >
                      {BOOKING_STATUSES.map((status) => (
                        <option key={status} value={status}>{status}</option>
                      ))}
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

function ManageStays({ visibleHotels, hosts, isAdmin, onSaveHotel, onDeleteHotel, onAssignHost }) {
  const [isAddingHotel, setIsAddingHotel] = useState(false);
  const [editingHotel, setEditingHotel] = useState(null);
  const [hotelToDelete, setHotelToDelete] = useState(null);
  const handleSaveHotel = (hotel) => {
    onSaveHotel(hotel);
    setIsAddingHotel(false);
    setEditingHotel(null);
  };

  const handleDeleteConfirm = () => {
    if (!hotelToDelete) return;
    onDeleteHotel(hotelToDelete.id);
    setHotelToDelete(null);
  };

  return (
    <section className="admin-section" aria-labelledby="hotel-management-heading">
      <div className="section-heading admin-section-heading">
        <div>
          <p className="eyebrow">Property data</p>
          <h2 id="hotel-management-heading">Manage stays</h2>
        </div>
        {!isAddingHotel && !editingHotel && (
          <button
            className="button button-primary"
            type="button"
            onClick={() => setIsAddingHotel(true)}
          >
            Add stay
          </button>
        )}
      </div>
      {isAddingHotel && (
        <HotelEditor
          onSave={handleSaveHotel}
          onCancel={() => setIsAddingHotel(false)}
        />
      )}
      {editingHotel && (
        <HotelEditor
          key={editingHotel.id}
          hotel={editingHotel}
          onSave={handleSaveHotel}
          onCancel={() => setEditingHotel(null)}
        />
      )}
      {hotelToDelete && (
        <div className="delete-confirmation" role="alert">
          <p>Remove {hotelToDelete.name} from the stays list?</p>
          <button
            className="button button-outline"
            type="button"
            onClick={() => setHotelToDelete(null)}
          >
            Keep stay
          </button>
          <button
            className="button button-danger"
            type="button"
            onClick={handleDeleteConfirm}
          >
            Remove stay
          </button>
        </div>
      )}
      {visibleHotels.length === 0 && (
        <p className="no-bookings">No stays assigned to this dashboard yet. Add a stay to get started.</p>
      )}
      <div className="table-scroll">
        <table className="admin-table">
          <thead>
            <tr>
              <th scope="col">Stay</th>
              <th scope="col">City</th>
              <th scope="col">Price / night</th>
              <th scope="col">Rooms</th>
              {isAdmin && <th scope="col">Host</th>}
              <th scope="col">Actions</th>
            </tr>
          </thead>
          <tbody>
            {visibleHotels.map((hotel) => (
              <tr key={hotel.id}>
                <td>{hotel.name}</td>
                <td>{hotel.city}</td>
                <td>{formatRupees(hotel.pricePerNight)}</td>
                <td>{hotel.availableRooms}</td>
                {isAdmin && (
                  <td>
                    <select
                      aria-label={`Host for ${hotel.name}`}
                      value={hosts.some((host) => host.email === hotel.sellerEmail) ? hotel.sellerEmail : ""}
                      onChange={(event) => onAssignHost(hotel.id, event.target.value)}
                    >
                      <option value="">Unassigned / admin</option>
                      {hosts.map((host) => (
                        <option key={host.email} value={host.email}>{host.fullName}</option>
                      ))}
                    </select>
                  </td>
                )}
                <td className="table-actions">
                  <button
                    className="button button-outline"
                    type="button"
                    onClick={() => {
                      setIsAddingHotel(false);
                      setEditingHotel(hotel);
                    }}
                  >
                    Edit
                  </button>
                  <button
                    className="button button-danger"
                    type="button"
                    onClick={() => setHotelToDelete(hotel)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

function ManageAccounts({ users, currentUser, view, onUserUpdate }) {
  return (
    <section className="admin-section" aria-labelledby="account-management-heading">
      <div className="section-heading admin-section-heading">
        <div>
          <p className="eyebrow">People</p>
          <h2 id="account-management-heading">{view === "overview" ? "Accounts by role" : "Manage accounts"}</h2>
        </div>
        <p>{users.length} accounts</p>
      </div>
      <div className="dashboard-stats" aria-label="Accounts by role">
        {["admin", "seller", "guest"].map((role) => (
          <article className="dashboard-stat" key={role}>
            <strong>{users.filter((user) => user.role === role).length}</strong>
            <span>{role === "seller" ? "Hosts" : role === "guest" ? "Guests" : "Admins"}</span>
          </article>
        ))}
      </div>
      {view === "users" && (
      <div className="table-scroll">
        <table className="admin-table">
          <thead>
            <tr>
              <th scope="col">Name</th>
              <th scope="col">Email</th>
              <th scope="col">Role</th>
              <th scope="col">Status</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => {
              const isCurrentUser = user.email === currentUser.email;
              return (
                <tr key={user.email}>
                  <td>{user.fullName}</td>
                  <td>{user.email}</td>
                  <td>
                    <select
                      aria-label={`Role for ${user.email}`}
                      value={user.role}
                      disabled={isCurrentUser}
                      onChange={(event) =>
                        onUserUpdate(user.email, { role: event.target.value })
                      }
                    >
                      <option value="guest">Guest</option>
                      <option value="seller">Seller</option>
                      <option value="admin">Admin</option>
                    </select>
                  </td>
                  <td>
                    <label className="form-check form-switch account-status-switch">
                      <input
                        className="form-check-input"
                        type="checkbox"
                        role="switch"
                        aria-label={`Active status for ${user.email}`}
                        checked={user.status === "Active"}
                        disabled={isCurrentUser}
                        onChange={(event) =>
                          onUserUpdate(user.email, {
                            status: event.target.checked ? "Active" : "Inactive",
                          })
                        }
                      />
                      <span className={user.status === "Active" ? "account-status-active" : "account-status-inactive"}>
                        {user.status}
                      </span>
                    </label>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      )}
    </section>
  );
}

function AdminDashboard({
  view = "overview",
  hotels,
  bookings,
  users,
  currentUser,
  onSaveHotel,
  onDeleteHotel,
  onUserUpdate,
  onAssignHost,
  onBookingStatus,
}) {
  const isAdmin = currentUser.role === "admin";
  const visibleHotels = hotels.filter((hotel) => canManageHotel(currentUser, hotel));
  const receivedBookings = bookings
    .filter((booking) => canManageBooking(currentUser, booking))
    .sort((first, second) => (second.createdAt || second.checkIn || "").localeCompare(first.createdAt || first.checkIn || ""));
  const hosts = users.filter((user) => user.role === "seller");
  const pendingCount = receivedBookings.filter((booking) => getBookingStatus(booking) === "PENDING").length;
  const lowRoomHotels = visibleHotels.filter((hotel) => hotel.availableRooms <= 2);
  const bookingValue = receivedBookings
    .filter((booking) => getBookingStatus(booking) !== "CANCELLED")
    .reduce((total, booking) => total + Number(booking.total || 0), 0);
  const availableRooms = visibleHotels.reduce(
    (total, hotel) => total + Number(hotel.availableRooms || 0),
    0,
  );

  return (
    <main className="admin-page section-container">
      <header className="page-heading">
        <p className="eyebrow">{isAdmin ? "All properties" : "Your properties"}</p>
        <h1>{getDashboardHeading(view, isAdmin)}</h1>
        <p>{isAdmin ? "Review all listings and booking activity." : "Review only your stays and their received bookings."}</p>
      </header>
      {view === "overview" && (
        <StaySummary
          visibleHotels={visibleHotels}
          availableRooms={availableRooms}
          receivedBookings={receivedBookings}
          pendingCount={pendingCount}
          bookingValue={bookingValue}
          lowRoomHotels={lowRoomHotels}
        />
      )}

      {(view === "overview" || view === "bookings") && (
        <ReceivedBookings receivedBookings={receivedBookings} onBookingStatus={onBookingStatus} />
      )}

      {view === "stays" && (
        <ManageStays
          visibleHotels={visibleHotels}
          hosts={hosts}
          isAdmin={isAdmin}
          onSaveHotel={onSaveHotel}
          onDeleteHotel={onDeleteHotel}
          onAssignHost={onAssignHost}
        />
      )}

      {isAdmin && (view === "overview" || view === "users") && (
        <ManageAccounts users={users} currentUser={currentUser} view={view} onUserUpdate={onUserUpdate} />
      )}
    </main>
  );
}

export default AdminDashboard;
