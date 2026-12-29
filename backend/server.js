require("dotenv").config();
const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const rateLimit = require("express-rate-limit");

const db = require("./db");
const trackRoute = require("./routes/track");
const introduceRoute = require("./routes/introduce");
const messageRoute = require("./routes/message");
const analyticsRoute = require("./routes/analytics");
const resumeRoute = require("./routes/resume");
const leetcodeRoute = require("./routes/leetcode");
const gfgRoute = require("./routes/gfg");

const app = express();
// Hosts like Render/Railway terminate HTTPS at a proxy. Trusting it lets
// req.secure reflect the real protocol (needed for Secure cross-site cookies)
// and gives the rate limiter the real client IP.
app.set("trust proxy", 1);
const PORT = process.env.PORT || 5000;
const allowedOrigins = [
  "http://localhost:5174",
  "http://127.0.0.1:5174",
  "https://my-portfolio-a-one.vercel.app",
  process.env.CLIENT_ORIGIN,
]
  .filter(Boolean)
  // Browsers send the origin without a trailing slash; a stray "/" in config
  // would otherwise make every cross-site request fail CORS.
  .map((o) => o.replace(/\/+$/, ""));

const isLocalhostOrigin = (origin) => {
  if (!origin) return true;
  try {
    const url = new URL(origin);
    return (
      (url.hostname === "localhost" || url.hostname === "127.0.0.1") &&
      (url.protocol === "http:" || url.protocol === "https:")
    );
  } catch {
    return false;
  }
};

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.includes(origin) || isLocalhostOrigin(origin)) {
        callback(null, true);
        return;
      }
      callback(new Error("Not allowed by CORS"));
    },
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

app.use(express.json());
app.use(cookieParser());

// Basic rate limiting so the contact form / analytics login can't be hammered.
const generalLimiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 300 });
const loginLimiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 20 });
// Each introduction sends an email, so keep one visitor from using up the quota.
const introLimiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 10 });

app.use("/api/", generalLimiter);
app.use("/api/analytics/login", loginLimiter);
app.use("/api/introduce", introLimiter);

app.get("/api/health", (req, res) => res.json({ ok: true, service: "portfolio-backend" }));

app.use("/api/track", trackRoute);
app.use("/api/introduce", introduceRoute);
app.use("/api/message", messageRoute);
app.use("/api/analytics", analyticsRoute);
app.use("/api/resume", resumeRoute);
app.use("/api/leetcode", leetcodeRoute);
app.use("/api/gfg", gfgRoute);

app.use((req, res) => res.status(404).json({ error: "Not found" }));

// eslint-disable-next-line no-unused-vars
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: "Internal server error" });
});

// Exit if the database isn't usable, so a misconfigured deploy fails visibly and
// the host keeps the previous version running.
db.init()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Portfolio backend running on http://localhost:${PORT} (database: ${db.isRemote ? "Turso" : "local file"})`);
    });
  })
  .catch((err) => {
    console.error("[db] Could not start:", err.message);
    process.exit(1);
  });

// module.exports = app;
