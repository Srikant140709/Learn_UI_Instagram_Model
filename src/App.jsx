// ─── APP ROOT ────────────────────────────────────────────────────────────────
// Flow:
//   screen 0 — Instagram LoginScreen
//   screen 1 — Fake DNS error (stuck forever)
//
// Press Ctrl+Shift+A anywhere to open the Admin DB Viewer.
// ─────────────────────────────────────────────────────────────────────────────

import { useState, useEffect } from "react";
import LoginScreen from "./components/LoginScreen";
import DnsError    from "./components/DnsError";
import AdminViewer from "./components/AdminViewer";
import "./App.css";

export default function App() {
  const [screen,     setScreen]     = useState(0);
  const [showAdmin,  setShowAdmin]  = useState(false);

  // Ctrl+Shift+A → open admin viewer from anywhere
  useEffect(() => {
    function handleKey(e) {
      if (e.ctrlKey && e.shiftKey && e.key === "A") {
        setShowAdmin((v) => !v);
      }
    }
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  return (
    <>
      {/* Admin viewer — floats over any screen */}
      {showAdmin && <AdminViewer onClose={() => setShowAdmin(false)} />}

      {/* Screen 0: Instagram login */}
      {screen === 0 && <LoginScreen onLogin={() => setScreen(1)} />}

      {/* Screen 1: DNS error — stuck forever */}
      {screen === 1 && <DnsError />}
    </>
  );
}
