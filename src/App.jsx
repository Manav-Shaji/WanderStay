import { lazy, Suspense, useRef, useState } from "react";
import {
  Link,
  Outlet,
  Route,
  Routes,
} from "react-router-dom";
import BookingConfirmation from "./components/BookingConfirmation.jsx";
import BookingForm from "./components/BookingForm.jsx";
import DashboardLayout from "./components/DashboardLayout.jsx";
import HotelDetails from "./components/HotelDetails.jsx";
import HotelList from "./components/HotelList.jsx";
import PublicLayout from "./components/PublicLayout.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";
import { loadHotels, isValidUser, isValidBooking } from "./utils/storedData.js";
import {
  loadStoredArray,
  loadStoredText,
  removeStoredValue,
  saveStoredValue,
} from "./utils/localStorage.js";
import { getDateOffset, getDateValidationError } from "./utils/dates.js";
import {
  canManageHotel,
  canManageBooking,
  isOwnBooking,
  changeBookingStatus,
} from "./utils/bookings.js";


// Load other pages only when the user opens them.
const AccountPage = lazy(() => import("./components/AccountPage.jsx"));
const AdminDashboard = lazy(() => import("./components/AdminDashboard.jsx"));
const MyBookings = lazy(() => import("./components/MyBookings.jsx"));
const ProfilePage = lazy(() => import("./components/ProfilePage.jsx"));
const UserDashboard = lazy(() => import("./components/UserDashboard.jsx"));

// Check old bookings too: deleting a stay must not let its ID be reused.
function getNextHotelId(hotels, bookings) {
  let highestId = 0;
  for (const booking of bookings) {
    highestId = Math.max(highestId, Number(booking.hotel.id) || 0);
  }
  for (const hotel of hotels) {
    highestId = Math.max(highestId, hotel.id);
  }
  return highestId + 1;
}

function createBookingReference() {
  const characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  let referenceCode = "";
  for (let index = 0; index < 8; index += 1) {
    referenceCode += characters[Math.floor(Math.random() * characters.length)];
  }
  return `WS-${referenceCode}`;
}

function saveArray(key, values, setStorageMessage, errorMessage) {
  const saved = saveStoredValue(key, JSON.stringify(values));
  setStorageMessage(saved ? "" : errorMessage);
  return saved;
}

function BookingDialogs({
  selectedHotel,
  bookingHotel,
  confirmedBooking,
  currentUser,
  checkIn,
  checkOut,
  todayDate,
  dateValidationError,
  onDateChange,
  onBook,
  onCloseDetails,
  onCloseBooking,
  onConfirm,
  onCloseConfirmation,
}) {
  return (
    <>
      {selectedHotel && (
        <HotelDetails
          hotel={selectedHotel}
          onClose={onCloseDetails}
          onBook={onBook}
        />
      )}
      {bookingHotel && (
        <BookingForm
          key={`${bookingHotel.id}-${currentUser?.email || "guest"}`}
          hotel={bookingHotel}
          currentUser={currentUser}
          checkIn={checkIn}
          checkOut={checkOut}
          todayDate={todayDate}
          dateValidationError={dateValidationError}
          onDateChange={onDateChange}
          onClose={onCloseBooking}
          onConfirm={onConfirm}
        />
      )}
      {confirmedBooking && (
        <BookingConfirmation
          booking={confirmedBooking}
          onClose={onCloseConfirmation}
        />
      )}
    </>
  );
}

function App() {
  const [hotels, setHotels] = useState(loadHotels);
  const [bookings, setBookings] = useState(() =>
    loadStoredArray("wanderstay-bookings", [], isValidBooking),
  );
  const [users, setUsers] = useState(() =>
    loadStoredArray("wanderstay-users", [], isValidUser),
  );
  const [activeUserEmail, setActiveUserEmail] = useState(() =>
    loadStoredText("wanderstay-current-user"),
  );
  const [theme, setTheme] = useState(() => {
    const savedTheme = loadStoredText("wanderstay-theme", "light");
    return savedTheme === "dark" ? "dark" : "light";
  });
  const [storageMessage, setStorageMessage] = useState("");
  const [feedbackMessage, setFeedbackMessageState] = useState("");
  const feedbackTimer = useRef(null);
  // A new toast resets the timer so messages always have two seconds on screen.
  const showFeedback = (message) => {
    clearTimeout(feedbackTimer.current);
    setFeedbackMessageState(message);
    if (message) {
      feedbackTimer.current = setTimeout(() => setFeedbackMessageState(""), 2000);
    }
  };
  const [checkIn, setCheckIn] = useState(getDateOffset(0));
  const [checkOut, setCheckOut] = useState(getDateOffset(1));
  const [selectedHotel, setSelectedHotel] = useState(null);
  const [bookingHotel, setBookingHotel] = useState(null);
  const [confirmedBooking, setConfirmedBooking] = useState(null);
  const todayDate = getDateOffset();
  const dateValidationError = getDateValidationError(checkIn, checkOut);
  const currentUser = users.find(
    (user) =>
      user.email === activeUserEmail && user.status === "Active",
  );
  const userBookings = currentUser
    ? bookings
        .filter((booking) => isOwnBooking(currentUser, booking))
        .sort((first, second) =>
          (second.checkIn || "").localeCompare(first.checkIn || ""),
        )
    : [];

  const handleDateChange = (event) => {
    const { name, value } = event.target;
    if (name === "checkIn") {
      setCheckIn(value);
    } else {
      setCheckOut(value);
    }
  };

  const handleResetDates = () => {
    setCheckIn(getDateOffset(0));
    setCheckOut(getDateOffset(1));
  };

  const handleRegister = (accountDetails) => {
    const emailExists = users.some(
      (user) => user.email === accountDetails.email,
    );
    if (emailExists) {
      return { success: false, message: "An account with this email already exists." };
    }

    const account = {
      ...accountDetails,
      id: Date.now(),
      role: users.length === 0 ? "admin" : "guest",
      status: "Active",
    };
    const nextUsers = [...users, account];
    setUsers(nextUsers);
    saveArray(
      "wanderstay-users",
      nextUsers,
      setStorageMessage,
      "The account was created for this session, but could not be saved in this browser.",
    );
    showFeedback("Account created. Log in to continue.");
    return { success: true };
  };

  const handleLogin = ({ email, password }) => {
    const account = users.find(
      (user) => user.email === email && user.password === password,
    );
    if (!account) {
      return { success: false, message: "Invalid email or password." };
    }
    if (account.status !== "Active") {
      return { success: false, message: "This account is inactive." };
    }

    setActiveUserEmail(account.email);
    const saved = saveStoredValue("wanderstay-current-user", account.email);
    setStorageMessage(
      saved
        ? ""
        : "You are logged in for this session, but your sign-in could not be saved.",
    );
    showFeedback("You are logged in.");
    return { success: true, role: account.role };
  };

  const handleLogout = () => {
    setActiveUserEmail("");
    const removed = removeStoredValue("wanderstay-current-user");
    setStorageMessage(
      removed ? "" : "You are logged out for this session, but the saved sign-in could not be removed.",
    );
    showFeedback("You have been logged out.");
  };

  const handleThemeToggle = () => {
    const nextTheme = theme === "light" ? "dark" : "light";
    setTheme(nextTheme);
    const saved = saveStoredValue("wanderstay-theme", nextTheme);
    setStorageMessage(
      saved ? "" : "The theme changed for this session, but could not be saved.",
    );
    showFeedback(`${nextTheme === "dark" ? "Dark" : "Light"} theme enabled.`);
  };

  const handleSaveHotel = (hotelDetails) => {
    const canAddStay = currentUser && ["admin", "seller"].includes(currentUser.role);
    if (!canAddStay) return;

    let nextHotels;

    // Editing replaces one hotel; adding creates a new ID and appends a hotel.
    if (hotelDetails.id) {
      const existingHotel = hotels.find((hotel) => hotel.id === hotelDetails.id);
      if (!canManageHotel(currentUser, existingHotel)) return;

      const updatedHotel = {
        ...hotelDetails,
        sellerEmail: existingHotel.sellerEmail || "",
      };
      nextHotels = hotels.map((hotel) =>
        hotel.id === hotelDetails.id ? updatedHotel : hotel,
      );
    } else {
      const newHotel = {
        ...hotelDetails,
        sellerEmail: currentUser.email,
        id: getNextHotelId(hotels, bookings),
      };
      nextHotels = [...hotels, newHotel];
    }

    setHotels(nextHotels);
    saveArray(
      "wanderstay-hotels",
      nextHotels,
      setStorageMessage,
      "The stay was updated for this session, but could not be saved in this browser.",
    );
    showFeedback(
      hotelDetails.id ? "Stay updated." : "Stay added to the collection.",
    );
  };

  const handleDeleteHotel = (hotelId) => {
    const hotel = hotels.find((item) => item.id === hotelId);
    if (!canManageHotel(currentUser, hotel)) return;
    const nextHotels = hotels.filter((hotel) => hotel.id !== hotelId);
    setHotels(nextHotels);
    saveArray(
      "wanderstay-hotels",
      nextHotels,
      setStorageMessage,
      "The stay was removed for this session, but could not be saved in this browser.",
    );
    showFeedback("Stay removed from the collection.");
  };

  const handleAssignHost = (hotelId, sellerEmail) => {
    if (currentUser?.role !== "admin") return;
    if (sellerEmail && !users.some((user) => user.email === sellerEmail && user.role === "seller")) return;
    const nextHotels = hotels.map((hotel) =>
      hotel.id === hotelId ? { ...hotel, sellerEmail } : hotel,
    );
    setHotels(nextHotels);
    saveArray("wanderstay-hotels", nextHotels, setStorageMessage,
      "The host assignment could not be saved in this browser.");
    showFeedback("Stay host updated. Previous bookings keep their original host.");
  };

  const handleUserUpdate = (email, updates) => {
    if (currentUser?.role !== "admin") return;
    if (email === currentUser?.email) {
      showFeedback("Your own account role and status cannot be changed here.");
      return;
    }
    const nextUsers = users.map((user) =>
      user.email === email ? { ...user, ...updates } : user,
    );
    setUsers(nextUsers);
    saveArray(
      "wanderstay-users",
      nextUsers,
      setStorageMessage,
      "The account was updated for this session, but could not be saved in this browser.",
    );
    showFeedback("Account updated.");
  };

  const handleConfirmBooking = (bookingDetails) => {
    const hotel = hotels.find((item) => item.id === bookingDetails.hotel.id);
    if (!hotel || !hotel.isAvailable || !hotel.availableRooms) {
      showFeedback("This stay is no longer available.");
      return;
    }
    const booking = {
      ...bookingDetails,
      hotel: { ...hotel },
      accountEmail: currentUser?.email || null,
      reference: createBookingReference(),
      status: "PENDING",
      createdAt: new Date().toISOString(),
      statusHistory: [{ status: "PENDING", date: new Date().toISOString() }],
    };
    const nextBookings = [...bookings, booking];
    setBookings(nextBookings);
    setBookingHotel(null);
    setConfirmedBooking(booking);
    saveArray(
      "wanderstay-bookings",
      nextBookings,
      setStorageMessage,
      "This booking is shown for this session, but could not be saved in this browser.",
    );
    showFeedback("Simulated booking created.");
  };

  const saveBookingStatus = (booking, status) => {
    const updatedBooking = changeBookingStatus(booking, status);
    if (updatedBooking === booking) return;
    const nextBookings = bookings.map((item) =>
      item.reference === booking.reference ? updatedBooking : item,
    );
    setBookings(nextBookings);
    saveArray("wanderstay-bookings", nextBookings, setStorageMessage,
      "The booking status could not be saved in this browser.");
    showFeedback(`Booking updated to ${status.toLowerCase()}.`);
  };

  const handleCancelBooking = (reference) => {
    const booking = bookings.find((item) => item.reference === reference);
    if (!booking || !isOwnBooking(currentUser, booking)) return;
    saveBookingStatus(booking, "CANCELLED");
  };

  const handleBookingStatus = (reference, status) => {
    const booking = bookings.find((item) => item.reference === reference);
    if (!booking || !canManageBooking(currentUser, booking)) return;
    saveBookingStatus(booking, status);
  };

  const handleOpenBooking = (hotel) => {
    showFeedback("");
    setSelectedHotel(null);
    setBookingHotel(hotel);
  };

  return (
    <div className="app-shell" data-theme={theme}>
      {feedbackMessage && (
        <div className="feedback-message" role="status" aria-live="polite">
          <span>{feedbackMessage}</span>
          <button
            type="button"
            className="feedback-dismiss"
            aria-label="Dismiss message"
            onClick={() => showFeedback("")}
          >
            ×
          </button>
        </div>
      )}
      {storageMessage && (
        <p className="storage-message" role="alert" aria-live="assertive">
          {storageMessage}
        </p>
      )}
      <Suspense fallback={<div className="route-loading" role="status">Loading page...</div>}>
        <Routes>
          <Route element={
            <PublicLayout
              currentUser={currentUser}
              theme={theme}
              onThemeToggle={handleThemeToggle}
              onLogout={handleLogout}
            />
          }>
          <Route
            path="/"
            element={
              <HotelList
                hotels={hotels}
                checkIn={checkIn}
                checkOut={checkOut}
                todayDate={todayDate}
                dateValidationError={dateValidationError}
                onDateChange={handleDateChange}
                onResetDates={handleResetDates}
                onOpenDetails={setSelectedHotel}
                onBook={handleOpenBooking}
                onActionMessage={showFeedback}
              />
            }
          />
          <Route
            path="/login"
            element={
              <AccountPage
                mode="login"
                onLogin={handleLogin}
                onRegister={handleRegister}
              />
            }
          />
          <Route
            path="/register"
            element={
              <AccountPage
                mode="register"
                onLogin={handleLogin}
                onRegister={handleRegister}
              />
            }
          />
          <Route
            path="/profile"
            element={
              <ProtectedRoute user={currentUser}>
                <ProfilePage user={currentUser} bookings={userBookings} onLogout={handleLogout} />
              </ProtectedRoute>
            }
          />
          <Route path="*" element={<Link className="not-found-link" to="/">Return to stays</Link>} />
          </Route>

          <Route element={
            <ProtectedRoute user={currentUser}>
              <DashboardLayout user={currentUser} onLogout={handleLogout} />
            </ProtectedRoute>
          }>
            <Route
              path="/dashboard"
              element={<UserDashboard user={currentUser} bookings={userBookings} />}
            />
            <Route
              path="/bookings"
              element={<MyBookings bookings={userBookings} onCancel={handleCancelBooking} />}
            />
            {[
              { path: "/admin", view: "overview" },
              { path: "/admin/stays", view: "stays" },
              { path: "/admin/bookings", view: "bookings" },
              { path: "/admin/users", view: "users" },
            ].map(({ path, view }) => (
              <Route
                key={path}
                path={path}
                element={
                  <ProtectedRoute
                    user={currentUser}
                    allowedRoles={view === "users" ? ["admin"] : ["admin", "seller"]}
                  >
                    <AdminDashboard
                      key={view}
                      view={view}
                      hotels={hotels}
                      bookings={bookings}
                      users={users}
                      currentUser={currentUser}
                      onSaveHotel={handleSaveHotel}
                      onDeleteHotel={handleDeleteHotel}
                      onUserUpdate={handleUserUpdate}
                      onAssignHost={handleAssignHost}
                      onBookingStatus={handleBookingStatus}
                    />
                  </ProtectedRoute>
                }
              />
            ))}
          </Route>
        </Routes>
      </Suspense>
      <BookingDialogs
        selectedHotel={selectedHotel}
        bookingHotel={bookingHotel}
        confirmedBooking={confirmedBooking}
        currentUser={currentUser}
        checkIn={checkIn}
        checkOut={checkOut}
        todayDate={todayDate}
        dateValidationError={dateValidationError}
        onDateChange={handleDateChange}
        onBook={handleOpenBooking}
        onCloseDetails={() => setSelectedHotel(null)}
        onCloseBooking={() => setBookingHotel(null)}
        onConfirm={handleConfirmBooking}
        onCloseConfirmation={() => setConfirmedBooking(null)}
      />
    </div>
  );
}

export default App;
