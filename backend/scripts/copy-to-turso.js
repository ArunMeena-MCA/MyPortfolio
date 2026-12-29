// Copies visitors, visits and messages from the local SQLite file into an empty
// Turso database. Run once, before the first deploy that uses Turso:
//
//   1. Create backend/.env.turso (git-ignored) with:
//        TURSO_DATABASE_URL=libsql://...
//        TURSO_AUTH_TOKEN=...
//   2. npm run copy-to-turso
//
// The settings live in their own file so local development keeps using the
// local database. The analytics password is not copied; the server takes the
// first one from ANALYTICS_PASSWORD.
const path = require("path");
const { createClient } = require("@libsql/client");

const root = path.join(__dirname, "..");
require("dotenv").config({ path: path.join(root, ".env.turso") });

const TABLES = ["visitors", "visits", "messages"];

async function main() {
  if (!process.env.TURSO_DATABASE_URL) {
    throw new Error("TURSO_DATABASE_URL is missing. Add it to backend/.env.turso");
  }

  const { client: target, SCHEMA } = require("../db");
  const file = path.join(root, "data", "portfolio.db").replace(/\\/g, "/");
  const source = createClient({ url: `file:${file}` });

  await target.batch(SCHEMA, "write");
  for (const table of TABLES) {
    const { rows } = await target.execute(`SELECT COUNT(*) FROM ${table}`);
    if (Number(rows[0][0]) > 0) {
      throw new Error(`The Turso table "${table}" already has data, so nothing was copied.`);
    }
  }

  const statements = [];
  for (const table of TABLES) {
    const { columns, rows } = await source.execute(`SELECT * FROM ${table}`);
    const sql = `INSERT INTO ${table} (${columns.join(", ")}) VALUES (${columns.map(() => "?").join(", ")})`;
    for (const row of rows) statements.push({ sql, args: columns.map((_, i) => row[i]) });
    console.log(`${table}: ${rows.length} rows`);
  }

  // One transaction: either everything is copied or nothing is.
  if (statements.length) await target.batch(statements, "write");
  console.log("Done. Everything was copied to Turso.");
}

main().catch((err) => {
  console.error("Copy failed:", err.message);
  process.exitCode = 1;
});
