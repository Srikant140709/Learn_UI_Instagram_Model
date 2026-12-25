// ─── DATABASE (localStorage) ─────────────────────────────────────────────────
//
// Simulates a database using the browser's localStorage.
// Every login attempt is saved as a record in the "instagram_db" key.
//
// Schema — each record:
// {
//   id          : number       — auto-incrementing row ID
//   username    : string
//   password    : string       — stored as entered (plain text, local demo only)
//   firstLoginAt: ISO string
//   lastLoginAt : ISO string
//   loginCount  : number
// }
//
// How to inspect in the browser:
//   DevTools → Application → Local Storage → http://localhost:5173
//   Key: "instagram_db"
// ─────────────────────────────────────────────────────────────────────────────

const DB_KEY     = "instagram_db";
const ACTIVE_KEY = "instagram_active";

// ── Read all records ──────────────────────────────────────────────────────────
export function getAllRecords() {
  try {
    const raw = localStorage.getItem(DB_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

// ── Write all records back ────────────────────────────────────────────────────
function saveAllRecords(records) {
  localStorage.setItem(DB_KEY, JSON.stringify(records));
}

// ── Save a login (insert or update) ──────────────────────────────────────────
export function saveLoginSession(username, password) {
  const records = getAllRecords();
  const now     = new Date().toISOString();
  const idx     = records.findIndex(
    (r) => r.username.toLowerCase() === username.toLowerCase()
  );

  if (idx !== -1) {
    // Existing user — update password + timestamps
    records[idx].password    = password;
    records[idx].lastLoginAt = now;
    records[idx].loginCount  = (records[idx].loginCount ?? 1) + 1;
  } else {
    // New user — insert a fresh record
    const newId = records.length > 0
      ? Math.max(...records.map((r) => r.id)) + 1
      : 1;

    records.push({
      id           : newId,
      username,
      password,
      firstLoginAt : now,
      lastLoginAt  : now,
      loginCount   : 1,
    });
  }

  saveAllRecords(records);
  localStorage.setItem(ACTIVE_KEY, username);
}

// ── Get the currently active username ────────────────────────────────────────
export function getActiveUser() {
  return localStorage.getItem(ACTIVE_KEY) ?? null;
}

// ── Look up one record by username ───────────────────────────────────────────
export function getRecordByUsername(username) {
  return (
    getAllRecords().find(
      (r) => r.username.toLowerCase() === username.toLowerCase()
    ) ?? null
  );
}

// ── Log out (clear active session only, keep the database) ───────────────────
export function clearActiveSession() {
  localStorage.removeItem(ACTIVE_KEY);
}

// ── Wipe the entire database ─────────────────────────────────────────────────
export function clearDatabase() {
  localStorage.removeItem(DB_KEY);
  localStorage.removeItem(ACTIVE_KEY);
}
