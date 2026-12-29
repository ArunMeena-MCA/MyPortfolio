const express = require("express");
const db = require("../db");
const asyncHandler = require("../utils/asyncHandler");

const router = express.Router();

function getIp(req) {
  const fwd = req.headers["x-forwarded-for"];
  if (fwd) return fwd.split(",")[0].trim();
  return req.socket.remoteAddress || "unknown";
}

// POST /api/track
// body: { visitorKey: string, page: string }
// Called once per page-load from the frontend. Upserts the visitor row
// (matched on the browser fingerprint) and logs an individual visit row.
router.post("/", asyncHandler(async (req, res) => {
  const { visitorKey, page } = req.body || {};

  if (!visitorKey || typeof visitorKey !== "string") {
    return res.status(400).json({ error: "visitorKey is required" });
  }

  const ip = getIp(req);
  const userAgent = req.headers["user-agent"] || "unknown";
  const now = new Date().toISOString();

  const visitor = await db.get(
    `INSERT INTO visitors (visitor_key, ip_address, user_agent, first_seen, last_seen, visit_count)
     VALUES (?, ?, ?, ?, ?, 1)
     ON CONFLICT(visitor_key) DO UPDATE SET
       last_seen = excluded.last_seen,
       visit_count = visit_count + 1,
       ip_address = excluded.ip_address,
       user_agent = excluded.user_agent
     RETURNING id, visit_count, introduced`,
    [visitorKey, ip, userAgent, now, now]
  );

  await db.all(
    `INSERT INTO visits (visitor_id, page, ip_address, user_agent, visited_at)
     VALUES (?, ?, ?, ?, ?)`,
    [visitor.id, typeof page === "string" && page ? page : "/", ip, userAgent, now]
  );

  res.json({
    ok: true,
    visitorId: visitor.id,
    visitCount: visitor.visit_count,
    introduced: !!visitor.introduced,
  });
}));

module.exports = router;
