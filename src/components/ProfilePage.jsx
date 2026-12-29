import { Link, useNavigate } from "react-router-dom";
import { ArrowRight, CalendarDays, Compass, LayoutDashboard, LogOut, Mail, ShieldCheck, UserRound } from "lucide-react";

function ProfilePage({ user, bookings = [], onLogout }) {
  const navigate = useNavigate();
  const role = user.role === "admin" ? "Administrator" : user.role === "seller" ? "Host" : "Guest";
  const dashboardPath = user.role === "guest" ? "/dashboard" : "/admin";

  const handleLogout = () => {
    onLogout();
    navigate("/", { replace: true });
  };

  return (
    <main className="account-page section-container travel-profile-page">
      <div className="travel-profile-hero">
        <div className="travel-profile-intro">
          <p className="travel-profile-kicker"><Compass size={16} aria-hidden="true" /> YOUR WANDERSTAY ACCOUNT</p>
          <div className="travel-profile-identity">
            <span className="travel-profile-avatar" aria-hidden="true">{user.fullName.trim().charAt(0).toUpperCase()}</span>
            <div><h1>{user.fullName}</h1><p>{user.email}</p><span className="badge profile-role-badge">{role}</span></div>
          </div>
        </div>
        <div className="travel-profile-scene" aria-hidden="true">
          <span>MUNNAR, KERALA</span>
          <strong>Your next escape awaits.</strong>
        </div>
      </div>
      <div className="travel-profile-grid">
        <section className="card travel-profile-card">
          <div className="travel-profile-section-heading">
            <span className="travel-profile-icon"><UserRound size={20} /></span>
            <div><h2>Personal information</h2><p>Your account details at a glance.</p></div>
          </div>
          <dl className="travel-profile-details">
            <div><dt><UserRound size={16} /> Full name</dt><dd>{user.fullName}</dd></div>
            <div><dt><Mail size={16} /> Email address</dt><dd>{user.email}</dd></div>
            <div><dt><ShieldCheck size={16} /> Account role</dt><dd>{role}</dd></div>
            <div><dt><ShieldCheck size={16} /> Account status</dt><dd><span className="badge profile-status-badge">{user.status || "Active"}</span></dd></div>
          </dl>
        </section>
        <section className="card travel-profile-card">
          <div className="travel-profile-section-heading">
            <span className="travel-profile-icon"><CalendarDays size={20} /></span>
            <div><h2>Your travel space</h2><p>Everything you need for your stays.</p></div>
          </div>
          <div className="travel-profile-booking-stat">
            <span><strong>{bookings.length}</strong><small>Saved bookings</small></span>
            <CalendarDays size={26} aria-hidden="true" />
          </div>
          <div className="list-group travel-profile-links">
            <Link to={dashboardPath} className="list-group-item list-group-item-action"><LayoutDashboard size={18} /><span>My dashboard</span><ArrowRight size={17} /></Link>
            <Link to="/bookings" className="list-group-item list-group-item-action"><CalendarDays size={18} /><span>My bookings</span><ArrowRight size={17} /></Link>
            <Link to="/" className="list-group-item list-group-item-action"><Compass size={18} /><span>Explore stays</span><ArrowRight size={17} /></Link>
          </div>
        </section>
      </div>
      <div className="travel-profile-signout">
        <p><ShieldCheck size={17} aria-hidden="true" /> Manage your session securely.</p>
        <button className="button button-outline" type="button" onClick={handleLogout}><LogOut size={17} /> Log out</button>
      </div>
    </main>
  );
}
export default ProfilePage;
