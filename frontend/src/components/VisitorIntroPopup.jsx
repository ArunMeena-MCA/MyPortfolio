import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FiX, FiUser } from "react-icons/fi";
import { introduceVisitor } from "../utils/api.js";
import {
  getVisitorKey,
  hasIntroduced,
  markIntroduced,
  dismissedIntroPopup,
  dismissIntroPopup,
} from "../utils/fingerprint.js";

export default function VisitorIntroPopup() {
  const [visible, setVisible] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", note: "" });
  const [status, setStatus] = useState("idle"); // idle | sending | sent

  useEffect(() => {
    if (hasIntroduced() || dismissedIntroPopup()) return;
    const timer = setTimeout(() => setVisible(true), 8000);
    return () => clearTimeout(timer);
  }, []);

  const close = () => {
    setVisible(false);
    dismissIntroPopup();
  };

  const submit = async (e) => {
    e.preventDefault();
    setStatus("sending");
    try {
      await introduceVisitor(getVisitorKey(), form);
      markIntroduced();
      setStatus("sent");
      setTimeout(() => setVisible(false), 1800);
    } catch {
      setStatus("idle");
    }
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 16 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="glass-strong fixed bottom-4 right-4 z-50 w-[calc(100vw-2rem)] max-w-sm rounded-3xl p-5 sm:bottom-6 sm:right-6"
        >
          <button
            onClick={close}
            aria-label="Dismiss"
            className="absolute right-3 top-3 grid h-7 w-7 place-items-center rounded-full text-muted transition-colors hover:bg-panel hover:text-ink"
          >
            <FiX size={16} />
          </button>

          {status === "sent" ? (
            <div className="flex items-center gap-2 py-2 text-sm text-mint">
              <FiUser /> {form.name.trim() || form.email.trim() || form.note.trim() ? "Thanks for introducing yourself!" : "Hi! Thanks for stopping by 👋"}
            </div>
          ) : (
            <>
              <div className="mb-3 flex items-center gap-2">
                <span className="grid h-7 w-7 place-items-center rounded-full border border-border text-muted"><FiUser size={13} /></span>
                <p className="text-sm font-medium text-ink">Mind introducing yourself?</p>
              </div>
              <p className="mb-4 text-xs text-muted">Let me know who you are! 👋</p>
              <form onSubmit={submit} className="space-y-2">
                <input
                  value={form.name}
                  onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                  placeholder="Your name (optional)"
                  className="field rounded-lg px-3 py-2 text-xs"
                />
                <input
                  value={form.email}
                  onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                  placeholder="Email (optional)"
                  className="field rounded-lg px-3 py-2 text-xs"
                />
                <input
                  value={form.note}
                  onChange={(e) => setForm((f) => ({ ...f, note: e.target.value }))}
                  placeholder="Tell me more here ? (optional)"
                  className="field rounded-lg px-3 py-2 text-xs"
                />
                <div className="flex gap-2 pt-1">
                  <button
                    type="submit"
                    disabled={status === "sending"}
                    className="btn-primary btn-sm flex-1"
                  >
                    {status === "sending" ? "Sending..." : "Say hi"}
                  </button>
                  <button
                    type="button"
                    onClick={close}
                    className="btn-ghost btn-sm text-muted"
                  >
                    Maybe later
                  </button>
                </div>
              </form>
            </>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
