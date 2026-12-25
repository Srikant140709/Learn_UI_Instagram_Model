// ─── DATABASE (localStorage) ─────────────────────────────────────────────────
//
// Two tables stored as JSON in localStorage:
//
//   instagram_users        → one record per unique username (upserted on login)
//   instagram_login_events → one record per login attempt (always appended)
//
// ─────────────────────────────────────────────────────────────────────────────

const USERS_KEY  = "instagram_users";
const EVENTS_KEY = "instagram_login_events";

// ── Helpers ───────────────────────────────────────────────────────────────────
function readTable(key) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function writeTable(key, data) {
  localStorage.setItem(key, JSON.stringify(data));
}

function nextId(rows) {
  return rows.length === 0 ? 1 : Math.max(...rows.map((r) => r.id)) + 1;
}

// ── Save a login ──────────────────────────────────────────────────────────────
export function saveLoginSession(username, password) {
  const now    = new Date().toISOString();
  const users  = readTable(USERS_KEY);
  const events = readTable(EVENTS_KEY);

  // Upsert into users table
  const idx = users.findIndex(
    (u) => u.username.toLowerCase() === username.toLowerCase()
  );

  let userId;
  if (idx !== -1) {
    users[idx].password    = password;
    users[idx].lastLoginAt = now;
    users[idx].loginCount  = (users[idx].loginCount || 1) + 1;
    userId = users[idx].id;
  } else {
    userId = nextId(users);
    users.push({
      id           : userId,
      username,
      password,
      firstLoginAt : now,
      lastLoginAt  : now,
      loginCount   : 1,
    });
  }

  // Always append a new login event
  events.push({
    id          : nextId(events),
    userId,
    username,
    password,
    loggedInAt  : now,
  });

  writeTable(USERS_KEY,  users);
  writeTable(EVENTS_KEY, events);
}

// ── Read all users ────────────────────────────────────────────────────────────
export function getAllUsers() {
  return readTable(USERS_KEY);
}

// ── Read all login events ─────────────────────────────────────────────────────
export function getAllLoginEvents() {
  return readTable(EVENTS_KEY);
}

// ── Wipe everything ───────────────────────────────────────────────────────────
export function clearDatabase() {
  localStorage.removeItem(USERS_KEY);
  localStorage.removeItem(EVENTS_KEY);
}
