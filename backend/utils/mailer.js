const nodemailer = require("nodemailer");

// Sends through SMTP with nodemailer. Two setups, picked by what is configured:
//
// 1. Any SMTP provider (used when SMTP_HOST is set). Render's free plan blocks
//    ports 25, 465 and 587, so use a provider with another port there,
//    e.g. Resend: SMTP_HOST=smtp.resend.com, SMTP_PORT=2587, SMTP_USER=resend,
//    SMTP_PASS=<API key>, MAIL_FROM=onboarding@resend.dev
//      SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS
//      MAIL_FROM=you@gmail.com        <- sender address verified with the provider
//
// 2. Gmail. Works locally, or on hosts that allow 465/587 (Gmail has no other port).
//    Needs an app password from https://myaccount.google.com/apppasswords
//      GMAIL_USER, GMAIL_APP_PASSWORD
//
// Both need NOTIFY_EMAIL, the address that receives the mail.

const SEND_TIMEOUT_MS = 15000;
const EMAIL_RE = /^[^\s@<>,]+@[^\s@<>,]+\.[^\s@<>,]+$/;

let transporter = null;

function getTransporter() {
  if (transporter) return transporter;

  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, GMAIL_USER, GMAIL_APP_PASSWORD } = process.env;
  const timeouts = {
    connectionTimeout: SEND_TIMEOUT_MS,
    greetingTimeout: SEND_TIMEOUT_MS,
    socketTimeout: SEND_TIMEOUT_MS,
  };

  if (SMTP_HOST && SMTP_USER && SMTP_PASS) {
    const port = Number(SMTP_PORT) || 2587;
    transporter = nodemailer.createTransport({
      host: SMTP_HOST,
      port,
      secure: port === 465,
      requireTLS: port !== 465, // never send the login over an unencrypted connection
      auth: { user: SMTP_USER, pass: SMTP_PASS },
      ...timeouts,
    });
  } else if (GMAIL_USER && GMAIL_APP_PASSWORD) {
    transporter = nodemailer.createTransport({
      service: "gmail",
      auth: { user: GMAIL_USER, pass: GMAIL_APP_PASSWORD },
      ...timeouts,
    });
  }

  return transporter;
}

/**
 * Emails the site owner. Never throws - logs and resolves so a mail failure
 * never breaks the visitor-facing request.
 */
async function notifyOwner({ subject, heading, name, email, message }) {
  const t = getTransporter();
  const to = process.env.NOTIFY_EMAIL;
  const from = process.env.MAIL_FROM || process.env.GMAIL_USER;

  if (!t || !to || !from) {
    console.warn(
      "[mailer] Skipping email notification - set NOTIFY_EMAIL plus SMTP_HOST/SMTP_USER/SMTP_PASS/MAIL_FROM (or GMAIL_USER/GMAIL_APP_PASSWORD)"
    );
    return;
  }

  const sender = `${name}${email ? ` (${email})` : ""}`;

  try {
    await t.sendMail({
      from: { name: "Portfolio Website", address: from },
      to,
      // Lets you reply straight to the visitor when they left a valid address.
      replyTo: EMAIL_RE.test(email || "") ? email : undefined,
      subject: subject.replace(/\s+/g, " "),
      text: `${heading}\n\nFrom: ${sender}\n\nMessage:\n${message}`,
      html: `
        <div style="font-family:sans-serif;line-height:1.6">
          <h2>${escapeHtml(heading)}</h2>
          <p><strong>From:</strong> ${escapeHtml(sender)}</p>
          <p><strong>Message:</strong></p>
          <p style="white-space:pre-wrap;border-left:3px solid #7c5cff;padding-left:12px">${escapeHtml(
            message
          )}</p>
        </div>
      `,
    });
    console.log("[mailer] Notification sent");
  } catch (err) {
    console.error("[mailer] Failed to send notification email:", err.message);
  }
}

// Contact form
const sendMessageNotification = ({ name, email, message }) =>
  notifyOwner({
    subject: `New message on Portfolio Website from ${name}`,
    heading: "New message on your portfolio",
    name,
    email,
    message,
  });

// "Introduce yourself" popup - every field is optional
const sendIntroNotification = ({ name, email, note }) => {
  const who = name || email || "Anonymous visitor";
  return notifyOwner({
    subject: `${who} ${note ? "introduced themselves" : "said hi"} on Portfolio Website`,
    heading: "Someone said hi on your portfolio",
    name: name || "Anonymous visitor",
    email,
    message: note || "Just said hi 👋 (no message left)",
  });
};

function escapeHtml(str = "") {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

module.exports = { sendMessageNotification, sendIntroNotification };
