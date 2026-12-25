// ─── BOTTOM NAV ─────────────────────────────────────────────────────────────
// Fixed tab bar at the bottom of the screen.
// Active tab is tracked locally — in a real app this would come from the router.

import { useState } from "react";

const TABS = [
  {
    id: "home",
    label: "Home",
    icon: (
      <svg viewBox="0 0 24 24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
        <polyline points="9 22 9 12 15 12 15 22"/>
      </svg>
    ),
  },
  {
    id: "search",
    label: "Search",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
           strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="11" cy="11" r="8"/>
        <line x1="21" y1="21" x2="16.65" y2="16.65"/>
      </svg>
    ),
  },
  {
    id: "add",
    label: "Add",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
           strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="18" height="18" rx="3"/>
        <line x1="12" y1="8"  x2="12" y2="16"/>
        <line x1="8"  y1="12" x2="16" y2="12"/>
      </svg>
    ),
  },
  {
    id: "reels",
    label: "Reels",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
           strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="2" width="20" height="20" rx="2.18"/>
        <line x1="7"  y1="2"  x2="7"  y2="22"/>
        <line x1="17" y1="2"  x2="17" y2="22"/>
        <line x1="2"  y1="12" x2="22" y2="12"/>
        <line x1="2"  y1="7"  x2="7"  y2="7"/>
        <line x1="17" y1="7"  x2="22" y2="7"/>
        <line x1="17" y1="17" x2="22" y2="17"/>
        <line x1="2"  y1="17" x2="7"  y2="17"/>
      </svg>
    ),
  },
  {
    id: "profile",
    label: "Profile",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
           strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
        <circle cx="12" cy="7" r="4"/>
      </svg>
    ),
  },
];

export default function BottomNav() {
  const [active, setActive] = useState("home");

  return (
    <nav className="bottom-nav" aria-label="Main navigation">
      {TABS.map((tab) => (
        <button
          key={tab.id}
          className={`bottom-nav__tab ${active === tab.id ? "bottom-nav__tab--active" : ""}`}
          onClick={() => setActive(tab.id)}
          aria-label={tab.label}
          aria-current={active === tab.id ? "page" : undefined}
        >
          {tab.icon}
        </button>
      ))}
    </nav>
  );
}
