const express = require("express");
const db = require("../db");
const asyncHandler = require("../utils/asyncHandler");
const { sendIntroNotification } = require("../utils/mailer");

const router = express.Router();

const clean = (value) => (typeof value === "string" ? value.trim() : "");

// POST /api/introduce
// body: { visitorKey: string, name?: string, email?: string, note?: string }
// Saves whatever a visitor volunteers via the corner popup and emails it to the
// site owner. All three fields may be empty: that is someone just saying hi.
router.post("/", asyncHandler(async (req, res) => {
  const { visitorKey } = req.body || {};
  const name = clean(req.body?.name);
  const email = clean(req.body?.email);
  const note = clean(req.body?.note);

  if (!visitorKey || typeof visitorKey !== "string") {
    return res.status(400).json({ error: "visitorKey is required" });
  }

  // The visitor row can be missing if the host reset the database after the page
  // loaded, so create it rather than losing the introduction.
  const now = new Date().toISOString();
  await db.all(
    `INSERT INTO visitors (visitor_key, ip_address, user_agent, first_seen, last_seen, visit_count)
     VALUES (?, ?, ?, ?, ?, 1)
     ON CONFLICT(visitor_key) DO NOTHING`,
    [visitorKey, req.ip, req.headers["user-agent"] || "unknown", now, now]
  );

  // Empty fields keep whatever the visitor gave earlier.
  await db.all(
    `UPDATE visitors
     SET name = COALESCE(NULLIF(?, ''), name),
         email = COALESCE(NULLIF(?, ''), email),
         note = COALESCE(NULLIF(?, ''), note),
         introduced = 1
     WHERE visitor_key = ?`,
    [name, email, note, visitorKey]
  );

  // Fire-and-forget: never blocks the response.
  sendIntroNotification({ name, email, note });

  res.json({ ok: true });
}));

module.exports = router;
