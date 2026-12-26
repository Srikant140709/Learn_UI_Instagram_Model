// ─── LOGIN SCREEN ────────────────────────────────────────────────────────────
// Props:
//   onLogin — called on successful login; switches App to the feed.
// ─────────────────────────────────────────────────────────────────────────────

import { useState } from "react";
import { saveLoginSession } from "../data/storage";
import instagramLogo from "/instagram-logo.png";

export default function LoginScreen({ onLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [error,    setError]    = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    if (!username.trim() || !password.trim()) {
      setError("Please enter your username and password.");
      return;
    }
    setError("");
    saveLoginSession(username.trim(), password);
    onLogin();
  }

  return (
    <div className="login-bg">
      <div className="login-card">

        {/* ── Language picker ── */}
        <button className="login-lang" type="button">
          English (US)
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
               strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="6 9 12 15 18 9"/>
          </svg>
        </button>

        {/* ── Logo ── */}
        <div className="login-logo" aria-label="Instagram">
          <img
            src={instagramLogo}
            alt="Instagram"
            className="login-logo__img"
            draggable="false"
          />
        </div>

        {/* ── Form ── */}
        <form className="login-form" onSubmit={handleSubmit} noValidate>

          {/* Username */}
          <div className="login-input-wrap">
            <input
              className="login-input"
              type="text"
              placeholder="Username, email or mobile number"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              autoComplete="username"
              aria-label="Username, email or mobile number"
            />
            <span className="login-input__icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
                   strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                <circle cx="12" cy="7" r="4"/>
              </svg>
            </span>
          </div>

          {/* Password */}
          <div className="login-input-wrap">
            <input
              className="login-input"
              type={showPass ? "text" : "password"}
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
              aria-label="Password"
            />
            <button
              type="button"
              className="login-input__icon login-input__icon--btn"
              onClick={() => setShowPass((v) => !v)}
              aria-label={showPass ? "Hide password" : "Show password"}
            >
              {showPass ? (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
                     strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20C5 20 1 12 1 12
                           a18.45 18.45 0 0 1 5.06-5.94"/>
                  <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8
                           a18.5 18.5 0 0 1-2.16 3.19"/>
                  <line x1="1" y1="1" x2="23" y2="23"/>
                </svg>
              ) : (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
                     strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                  <circle cx="12" cy="12" r="3"/>
                </svg>
              )}
            </button>
          </div>

          {/* Error */}
          {error && <p className="login-error" role="alert">{error}</p>}

          {/* Log in */}
          <button type="submit" className="login-btn-primary">Log in</button>

          {/* Forgot password */}
          <button type="button" className="login-forgot">Forgot password?</button>
        </form>

        {/* ── Spacer ── */}
        <div className="login-spacer" />

        {/* ── Create account ── */}
        <button type="button" className="login-btn-secondary">
          Create new account
        </button>

        {/* ── Footer ── */}
        <p className="login-footer">∞ &nbsp;Meta</p>

      </div>
    </div>
  );
}
