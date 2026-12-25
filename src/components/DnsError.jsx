// ─── FAKE DNS ERROR ───────────────────────────────────────────────────────────
// Final screen after login. Stays here forever.
// Reload button just re-renders the same error — never advances.
// ─────────────────────────────────────────────────────────────────────────────

import { useState } from "react";

export default function DnsError() {
  // key forces a full re-render on "Reload" — same screen, looks like a reload
  const [reloadKey, setReloadKey] = useState(0);

  return (
    <div className="dns-page" key={reloadKey}>

      {/* Broken document icon */}
      <div className="dns-icon" aria-hidden="true">
        <svg viewBox="0 0 72 72" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="10" y="4" width="40" height="52" rx="3"
                fill="none" stroke="#9aa0a6" strokeWidth="3"/>
          <path d="M38 4 L50 16 L38 16 Z" fill="#9aa0a6" opacity="0.5"/>
          <line x1="38" y1="4"  x2="38" y2="16" stroke="#9aa0a6" strokeWidth="3"/>
          <line x1="38" y1="16" x2="50" y2="16" stroke="#9aa0a6" strokeWidth="3"/>
          <circle cx="27" cy="34" r="2.5" fill="#9aa0a6"/>
          <circle cx="39" cy="34" r="2.5" fill="#9aa0a6"/>
          <path d="M24 42 Q33 37 42 42" stroke="#9aa0a6" strokeWidth="2.5"
                fill="none" strokeLinecap="round"/>
        </svg>
      </div>

      <h1 className="dns-title">This site can't be reached</h1>

      <p className="dns-body">
        Check if there is a typo in <strong>the-pack.local</strong>.
      </p>
      <p className="dns-body">
        If spelling is correct,{" "}
        <span className="dns-link">try running Windows Network Diagnostics</span>.
      </p>

      <p className="dns-code">DNS_PROBE_FINISHED_NXDOMAIN</p>

      <div className="dns-btn-row">
        {/* Reload just re-renders this same error page — never goes anywhere */}
        <button
          className="dns-btn dns-btn--reload"
          onClick={() => setReloadKey(k => k + 1)}
        >
          Reload
        </button>
      </div>

    </div>
  );
}
