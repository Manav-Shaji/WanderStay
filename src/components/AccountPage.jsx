import { useState } from "react";
import { Compass, MapPin } from "lucide-react";
import hotelsData from "../data/hotels.js";
import { Link, useLocation, useNavigate } from "react-router-dom";

const EMPTY_VALUES = {
  fullName: "",
  email: "",
  password: "",
  confirmPassword: "",
};

// One field handles its label, input and validation message.
function AccountField({ id, label, name, type, autoComplete, value, error, onChange }) {
  const errorId = error ? `${id}-error` : undefined;
  return (
    <div className="form-field">
      <label htmlFor={id}>{label}</label>
      <input
        id={id}
        name={name}
        type={type}
        autoComplete={autoComplete}
        value={value}
        onChange={onChange}
        aria-invalid={Boolean(error)}
        aria-describedby={errorId}
      />
      {error && <p id={errorId} className="field-error" role="alert">{error}</p>}
    </div>
  );
}

function AccountPage({ mode, onLogin, onRegister }) {
  const [values, setValues] = useState(EMPTY_VALUES);
  const [errors, setErrors] = useState({});
  const [formMessage, setFormMessage] = useState("");
  const isRegisterPage = mode === "register";
  const location = useLocation();
  const navigate = useNavigate();

  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues({ ...values, [name]: value });
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const email = values.email.trim().toLowerCase();
    const nextErrors = {};

    if (isRegisterPage && !values.fullName.trim()) {
      nextErrors.fullName = "Enter your name.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      nextErrors.email = "Enter a valid email address.";
    }
    if (
      !values.password ||
      (isRegisterPage && values.password.length < 6)
    ) {
      nextErrors.password = isRegisterPage
        ? "Use at least 6 characters."
        : "Enter your password.";
    }
    if (isRegisterPage && values.password !== values.confirmPassword) {
      nextErrors.confirmPassword = "Passwords do not match.";
    }

    setErrors(nextErrors);
    setFormMessage("");
    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    let result;
    if (isRegisterPage) {
      result = onRegister({
        fullName: values.fullName.trim(),
        email,
        password: values.password,
      });
    } else {
      result = onLogin({ email, password: values.password });
    }

    if (!result.success) {
      setFormMessage(result.message);
      return;
    }

    if (isRegisterPage) {
      navigate("/login", { state: { registrationComplete: true } });
      return;
    }

    const dashboardPath = ["admin", "seller"].includes(result.role) ? "/admin" : "/dashboard";
    navigate(location.state?.from?.pathname || dashboardPath, {
      replace: true,
    });
  };

  return (
    <main className="account-page section-container travel-auth-page">
      <div className="travel-auth-layout card">
        <aside className="travel-auth-visual" style={{ backgroundImage: `linear-gradient(0deg, #183943e8, #18394355), url("${hotelsData[0].image}")` }}>
          <div><span className="travel-hero-kicker"><Compass size={19} aria-hidden="true" /> WANDERSTAY</span><h2>Explore more. Stay somewhere memorable.</h2><p><MapPin size={17} aria-hidden="true" /> Your next getaway starts here.</p></div>
        </aside>
        <section className="account-panel">
          <p className="eyebrow">{isRegisterPage ? "Create an account" : "Welcome back"}</p>
          <h1>{isRegisterPage ? "Register" : "Log in"}</h1>
          {location.state?.registrationComplete && (
            <p className="form-message" role="status">
              Registration complete. You can now log in.
            </p>
          )}
          {formMessage && (
            <p className="field-error" role="alert">
              {formMessage}
            </p>
          )}
          <form className="account-form" onSubmit={handleSubmit} noValidate>
            {isRegisterPage && (
              <AccountField
                id="account-name"
                label="Full name"
                name="fullName"
                autoComplete="name"
                value={values.fullName}
                error={errors.fullName}
                onChange={handleChange}
              />
            )}
            <AccountField
              id="account-email"
              label="Email"
              name="email"
              type="email"
              autoComplete="email"
              value={values.email}
              error={errors.email}
              onChange={handleChange}
            />
            <AccountField
              id="account-password"
              label="Password"
              name="password"
              type="password"
              autoComplete={isRegisterPage ? "new-password" : "current-password"}
              value={values.password}
              error={errors.password}
              onChange={handleChange}
            />
            {isRegisterPage && (
              <AccountField
                id="account-confirm-password"
                label="Confirm password"
                name="confirmPassword"
                type="password"
                autoComplete="new-password"
                value={values.confirmPassword}
                error={errors.confirmPassword}
                onChange={handleChange}
              />
            )}
            <button className="button button-primary" type="submit">
              {isRegisterPage ? "Create account" : "Log in"}
            </button>
          </form>
          <p className="account-switch">
            {isRegisterPage ? "Already have an account?" : "New to Wanderstay?"}{" "}
            <Link to={isRegisterPage ? "/login" : "/register"}>
              {isRegisterPage ? "Log in" : "Register"}
            </Link>
          </p>
        </section>
      </div>
    </main>
  );
}

export default AccountPage;
