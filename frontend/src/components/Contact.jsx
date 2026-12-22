import { useState } from "react";
import { motion } from "framer-motion";
import { FiSend, FiCheck, FiMapPin, FiMail } from "react-icons/fi";
import { personal_details } from "../config/data.js";
import { sendMessage } from "../utils/api.js";
import { getVisitorKey } from "../utils/fingerprint.js";
import { Section, SectionHeading, reveal } from "./Education.jsx";
import SocialLinks from "./SocialLinks.jsx";

export default function Contact() {
  const [form, setForm] = useState({ name: "", message: "" });
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error
  const [error, setError] = useState("");

  const update = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    if (!form.name.trim()) {
      setError("Please enter your name.");
      return;
    }
    if (!form.message.trim()) {
      setError("Please enter a message.");
      return;
    }
    setStatus("sending");
    setError("");
    try {
      await sendMessage(getVisitorKey(), form);
      setStatus("sent");
      setForm({ name: "", message: "" });
    } catch (err) {
      setStatus("error");
      setError(err.message);
    }
  };

  return (
    <Section id="contact">
      <SectionHeading eyebrow="Contact" title="Leave a message or suggestion" />
      <motion.p {...reveal(0.05)} className="mt-5 max-w-xl text-[15px] leading-relaxed text-muted">
        Have a role, project, feedback, or just want to say hi? Drop your name and a message below — I'll get notified right
        away and can reach you at{" "}
        <a href={`mailto:${personal_details.email}`} className="link-underline text-cyan-glow">
          {personal_details.email}
        </a>{" "}
        if I follow up.
      </motion.p>

      <div className="mt-12 grid gap-5 md:grid-cols-5">
        <motion.form {...reveal(0.1)} onSubmit={submit} className="card space-y-5 p-6 sm:p-7 md:col-span-3">
          <div>
            <label htmlFor="contact-name" className="mb-2 block text-sm text-ink">
              Name
            </label>
            <input id="contact-name" required value={form.name} onChange={update("name")} placeholder="Your name" className="field" />
          </div>
          <div>
            <label htmlFor="contact-message" className="mb-2 block text-sm text-ink">
              Message / Suggestion
            </label>
            <textarea
              id="contact-message"
              required
              rows={5}
              value={form.message}
              onChange={update("message")}
              placeholder="What's on your mind?"
              className="field resize-none"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            {error ? <p className="text-sm text-rose-400">{error}</p> : <span className="text-xs text-muted">Both fields are required.</span>}
            <button type="submit" disabled={status === "sending"} className="btn-primary">
              {status === "sent" ? (
                <>
                  <FiCheck size={15} /> Message sent
                </>
              ) : (
                <>
                  {status === "sending" ? "Sending…" : "Send message"} <FiSend size={14} />
                </>
              )}
            </button>
          </div>
        </motion.form>

        <motion.div {...reveal(0.16)} className="card flex flex-col justify-between p-6 sm:p-7 md:col-span-2">
          <div>
            <p className="eyebrow text-violet-glow">Elsewhere</p>
            <p className="mt-3 text-sm text-muted">Find me around the web:</p>
            <SocialLinks className="mt-4" />
          </div>
          <div className="mt-10 space-y-2.5 border-t border-border pt-5 text-sm text-muted">
            <p className="flex items-center gap-2.5">
              <FiMapPin size={14} /> {personal_details.location}
            </p>
            <a href={`mailto:${personal_details.email}`} className="flex items-center gap-2.5 transition-colors hover:text-ink">
              <FiMail size={14} /> {personal_details.email}
            </a>
          </div>
        </motion.div>
      </div>
    </Section>
  );
}
