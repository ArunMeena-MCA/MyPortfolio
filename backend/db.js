const fs = require("fs");
const path = require("path");
const { createClient } = require("@libsql/client");

// Production uses a hosted Turso database (TURSO_DATABASE_URL and
// TURSO_AUTH_TOKEN), because Render's free plan wipes local files on every
// restart. Without those settings a local SQLite file is used for development.
const isRemote = Boolean(process.env.TURSO_DATABASE_URL);

function localUrl() {
  const dir = path.join(__dirname, "data");
  fs.mkdirSync(dir, { recursive: true });
  return `file:${path.join(dir, "portfolio.db").replace(/\\/g, "/")}`;
}

const client = createClient(
  isRemote
    ? { url: process.env.TURSO_DATABASE_URL.trim(), authToken: (process.env.TURSO_AUTH_TOKEN || "").trim() }
    : { url: localUrl() }
);

const SCHEMA = [
  `CREATE TABLE IF NOT EXISTS visitors (
    id            INTEGER PRIMARY KEY AUTOINCREMENT,
    visitor_key   TEXT UNIQUE NOT NULL,     -- fingerprint hash (primary identity)
    ip_address    TEXT,
    user_agent    TEXT,
    name          TEXT,                     -- optional, given via the "introduce yourself" popup
    email         TEXT,                     -- optional
    note          TEXT,                     -- optional message left in the intro popup
    introduced    INTEGER DEFAULT 0,        -- 1 once they've filled the popup
    first_seen    TEXT NOT NULL,
    last_seen     TEXT NOT NULL,
    visit_count   INTEGER NOT NULL DEFAULT 1
  )`,
  `CREATE TABLE IF NOT EXISTS visits (
    id            INTEGER PRIMARY KEY AUTOINCREMENT,
    visitor_id    INTEGER NOT NULL REFERENCES visitors(id) ON DELETE CASCADE,
    page          TEXT,
    ip_address    TEXT,
    user_agent    TEXT,
    visited_at    TEXT NOT NULL
  )`,
  `CREATE TABLE IF NOT EXISTS messages (
    id            INTEGER PRIMARY KEY AUTOINCREMENT,
    visitor_id    INTEGER REFERENCES visitors(id) ON DELETE SET NULL,
    name          TEXT NOT NULL,
    email         TEXT,
    message       TEXT NOT NULL,
    ip_address    TEXT,
    created_at    TEXT NOT NULL
  )`,
  `CREATE TABLE IF NOT EXISTS admin_sessions (
    token         TEXT PRIMARY KEY,
    created_at    TEXT NOT NULL,
    expires_at    TEXT NOT NULL
  )`,
  `CREATE TABLE IF NOT EXISTS admin_settings (
    key           TEXT PRIMARY KEY,
    value         TEXT NOT NULL
  )`,
];

const toObjects = ({ columns, rows }) =>
  rows.map((row) => Object.fromEntries(columns.map((column, i) => [column, row[i]])));

/** Runs one statement and returns its rows as plain objects. */
const all = async (sql, args = []) => toObjects(await client.execute({ sql, args }));

/** Runs one statement and returns its first row, or undefined. */
const get = async (sql, args) => (await all(sql, args))[0];

/** Runs several read queries in one round trip; returns one row list per query. */
const readAll = async (queries) => (await client.batch(queries, "read")).map(toObjects);

/** Creates missing tables and the first analytics password. Call once at startup. */
async function init() {
  await client.batch(SCHEMA, "write");

  const existing = await get("SELECT 1 AS found FROM admin_settings WHERE key = 'analytics_password'");
  if (existing) return;

  if (isRemote && !process.env.ANALYTICS_PASSWORD) {
    throw new Error("Set ANALYTICS_PASSWORD: it becomes the /analytics password of the new database.");
  }
  await all("INSERT INTO admin_settings (key, value) VALUES ('analytics_password', ?)", [
    process.env.ANALYTICS_PASSWORD || "1",
  ]);
}

module.exports = { client, SCHEMA, isRemote, all, get, readAll, init };
