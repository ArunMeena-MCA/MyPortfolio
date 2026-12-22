const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

// Analytics session token. Sent as a Bearer header because the frontend and
// backend are on different domains in production, and many browsers block
// cross-site cookies. The backend still sets a cookie as a secondary path.
const ADMIN_TOKEN_KEY = "pf_admin_token";

function getAdminToken() {
  try {
    const raw = localStorage.getItem(ADMIN_TOKEN_KEY);
    if (!raw) return null;
    const { token, expiresAt } = JSON.parse(raw);
    if (!token || (expiresAt && new Date(expiresAt).getTime() < Date.now())) {
      localStorage.removeItem(ADMIN_TOKEN_KEY);
      return null;
    }
    return token;
  } catch {
    return null;
  }
}

function setAdminToken(token, expiresAt) {
  try {
    if (token) localStorage.setItem(ADMIN_TOKEN_KEY, JSON.stringify({ token, expiresAt }));
    else localStorage.removeItem(ADMIN_TOKEN_KEY);
  } catch {
    /* storage unavailable - cookie path still applies */
  }
}

async function request(path, options = {}) {
  const headers = { "Content-Type": "application/json" };
  const token = getAdminToken();
  if (token) headers.Authorization = `Bearer ${token}`;

  const res = await fetch(`${API_BASE}${path}`, {
    credentials: "include",
    headers,
    ...options,
  });

  let data = null;
  try {
    data = await res.json();
  } catch {
    /* no body */
  }

  if (!res.ok) {
    throw new Error((data && data.error) || `Request failed (${res.status})`);
  }
  return data;
}

export const trackVisit = (visitorKey, page) =>
  request("/track", { method: "POST", body: JSON.stringify({ visitorKey, page }) });

export const introduceVisitor = (visitorKey, payload) =>
  request("/introduce", { method: "POST", body: JSON.stringify({ visitorKey, ...payload }) });

export const sendMessage = (visitorKey, payload) =>
  request("/message", { method: "POST", body: JSON.stringify({ visitorKey, ...payload }) });

export const analyticsLogin = async (password) => {
  const data = await request("/analytics/login", { method: "POST", body: JSON.stringify({ password }) });
  setAdminToken(data && data.token, data && data.expiresAt);
  return data;
};

export const analyticsLogout = async () => {
  try {
    return await request("/analytics/logout", { method: "POST" });
  } finally {
    setAdminToken(null);
  }
};

export const analyticsMe = () =>
  request("/analytics/me").catch((err) => {
    setAdminToken(null);
    throw err;
  });

export const analyticsSummary = () => request("/analytics/summary");

export const changeAnalyticsPassword = (currentPassword, newPassword) =>
  request("/analytics/change-password", {
    method: "POST",
    body: JSON.stringify({ currentPassword, newPassword }),
  });

export const resumeUrl = () => {
  const configuredUrl = import.meta.env.VITE_RESUME_URL;
  if (configuredUrl) return configuredUrl;

  if (typeof window !== "undefined" && window.location.origin) {
    return `${window.location.origin}/resume.pdf`;
  }

  return `${API_BASE.replace(/\/$/, "")}/resume`;
};

export const fetchLeetCodeStats = () => request("/leetcode");
export const fetchGfgStats = () => request("/gfg");
