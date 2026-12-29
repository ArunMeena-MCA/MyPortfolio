const db = require("../db");
const asyncHandler = require("../utils/asyncHandler");

/**
 * Reads the admin session token from the "Authorization: Bearer <token>"
 * header (works cross-site in every browser) or, failing that, from the
 * "admin_token" cookie.
 */
function getAdminToken(req) {
  const header = req.headers.authorization || "";
  const match = header.match(/^Bearer\s+(.+)$/i);
  if (match) return match[1].trim();
  return (req.cookies && req.cookies.admin_token) || null;
}

/**
 * Protects /api/analytics/* routes. Expects a session token that was issued
 * by POST /api/analytics/login and hasn't expired yet.
 */
const requireAdmin = asyncHandler(async (req, res, next) => {
  const token = getAdminToken(req);

  if (!token) {
    return res.status(401).json({ error: "Not authenticated" });
  }

  const session = await db.get("SELECT * FROM admin_sessions WHERE token = ?", [token]);

  if (!session) {
    return res.status(401).json({ error: "Invalid session" });
  }

  if (new Date(session.expires_at).getTime() < Date.now()) {
    await db.all("DELETE FROM admin_sessions WHERE token = ?", [token]);
    return res.status(401).json({ error: "Session expired" });
  }

  next();
});

module.exports = { requireAdmin, getAdminToken };
