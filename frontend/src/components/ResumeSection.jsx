import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FiArrowUpRight, FiAward, FiBriefcase, FiDownload, FiFileText, FiMapPin, FiMaximize2, FiX } from "react-icons/fi";
import { FaGraduationCap } from "react-icons/fa";
import { educational_details, personal_details, professional } from "../config/data.js";
import { resumeUrl } from "../utils/api.js";
import { Section, SectionHeading, reveal } from "./Education.jsx";

const FILE_NAME = `${personal_details.name.replace(/\s+/g, "_")}_Resume.pdf`;

// Hide the browser's PDF toolbar and fit the page width, so the embedded
// document reads like a sheet of paper rather than a viewer app.
const embedUrl = (url) => `${url}#toolbar=0&navpanes=0&view=FitH`;

export default function ResumeSection() {
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    if (!expanded) return undefined;
    const onKey = (e) => e.key === "Escape" && setExpanded(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [expanded]);

  if (!personal_details.resumeAvailable) return null;

  const url = resumeUrl();
  const job = professional[0];
  const edu = educational_details[0];
  const skills = personal_details.coreStack || [];

  return (
    <Section id="resume">
      <SectionHeading title="My resume" />

      <div className="mt-12 grid gap-5 lg:grid-cols-[minmax(0,5fr)_minmax(0,8fr)]">
        {/* At a glance: the resume's key facts, readable without opening it */}
        <motion.aside {...reveal(0.05)} className="card flex flex-col p-6 sm:p-7">
          <div className="flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-2xl bg-gradient-to-br from-cyan-glow via-violet-glow to-pink-glow text-white shadow-[0_8px_24px_-8px_rgb(var(--c-violet)/0.7)]">
              <FiFileText size={18} />
            </span>
            <div>
              <p className="text-base font-medium tracking-tight text-ink">{personal_details.name}</p>
              <p className="text-sm text-muted">{personal_details.title}</p>
            </div>
          </div>

          <ul className="mt-7 space-y-4 text-sm">
            {job && (
              <Fact icon={<FiBriefcase size={14} />} label="Currently">
                {job.role} <span className="text-muted">at</span> <span className="text-cyan-glow">{job.company}</span>
              </Fact>
            )}
            {edu && (
              <Fact icon={<FaGraduationCap size={14} />} label="Education">
                {edu.degree.replace(/\s*\(.*\)/, "")} <span className="text-muted">·</span>{" "}
                <span className="text-violet-glow">{edu.institution.split(",")[0]}</span>
              </Fact>
            )}
            {edu?.highlight && (
              <Fact icon={<FiAward size={14} />} label="Highlight">
                {edu.highlight}
                {edu.score && <span className="text-muted"> · {edu.score}</span>}
              </Fact>
            )}
            <Fact icon={<FiMapPin size={14} />} label="Based in">
              {personal_details.location}
            </Fact>
          </ul>

          {skills.length > 0 && (
            <div className="mt-7">
              <p className="eyebrow">Core stack</p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {skills.map((s) => (
                  <span key={s} className="tag">
                    {s}
                  </span>
                ))}
              </div>
            </div>
          )}

          <div className="mt-8 flex flex-wrap gap-2 lg:mt-auto lg:pt-8">
            <a href={url} download={FILE_NAME} className="btn-primary btn-sm">
              <FiDownload size={13} /> Download PDF
            </a>
            <a href={url} target="_blank" rel="noopener noreferrer" className="btn-ghost btn-sm group">
              Open
              <FiArrowUpRight size={14} className="transition-transform duration-300 group-hover:-translate-y-px group-hover:translate-x-px" />
            </a>
          </div>
        </motion.aside>

        {/* Document stage: the PDF presented as a sheet inside a glass frame */}
        <motion.div {...reveal(0.12)} className="card flex flex-col overflow-hidden">
          <div className="flex items-center justify-between gap-3 px-5 py-3.5">
            <div className="flex items-center gap-3">
              <span className="flex gap-1.5" aria-hidden>
                <span className="h-2.5 w-2.5 rounded-full bg-pink-glow/70" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-glow/70" />
                <span className="h-2.5 w-2.5 rounded-full bg-mint/70" />
              </span>
              <span className="font-mono text-xs text-muted">{FILE_NAME}</span>
            </div>
            <div className="flex items-center gap-1">
              <span className="hidden md:block">
                <IconButton label="Expand resume" onClick={() => setExpanded(true)}>
                  <FiMaximize2 size={14} />
                </IconButton>
              </span>
              <IconButton as="a" href={url} download={FILE_NAME} label="Download resume">
                <FiDownload size={14} />
              </IconButton>
            </div>
          </div>

          {/* Desktop/tablet: embedded sheet. */}
          <div className="mx-3 mb-3 hidden overflow-hidden rounded-2xl bg-white shadow-[0_20px_50px_-20px_rgb(0_0_0/0.5)] ring-1 ring-black/5 md:block">
            <iframe title="Resume" src={embedUrl(url)} className="block h-[78vh] max-h-[920px] w-full" />
          </div>

          {/* Phones: most mobile browsers can't render a PDF inside a page,
              so show a paper-style preview that opens the real file. */}
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="group mx-3 mb-3 block rounded-2xl bg-white p-6 shadow-[0_20px_50px_-20px_rgb(0_0_0/0.5)] md:hidden"
          >
            <div className="h-3 w-2/5 rounded-full bg-slate-800" />
            <div className="mt-2 h-2 w-1/4 rounded-full bg-slate-400" />
            {[0, 1, 2].map((block) => (
              <div key={block} className="mt-6 space-y-1.5">
                <div className="h-2 w-1/3 rounded-full bg-gradient-to-r from-sky-500 to-violet-500 opacity-70" />
                <div className="h-1.5 w-full rounded-full bg-slate-200" />
                <div className="h-1.5 w-11/12 rounded-full bg-slate-200" />
                <div className="h-1.5 w-4/5 rounded-full bg-slate-200" />
              </div>
            ))}
            <p className="mt-7 flex items-center justify-center gap-1.5 text-sm font-medium text-slate-700">
              Tap to view the full resume
              <FiArrowUpRight size={14} className="transition-transform group-hover:-translate-y-px group-hover:translate-x-px" />
            </p>
          </a>
        </motion.div>
      </div>

      {/* Expanded reader */}
      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setExpanded(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-void/50 p-4 backdrop-blur-xl sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label="Resume"
          >
            <motion.div
              initial={{ opacity: 0, y: 16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.98 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="glass-strong flex h-full w-full max-w-5xl flex-col overflow-hidden rounded-3xl"
            >
              <div className="flex items-center justify-between gap-3 px-5 py-3.5">
                <span className="font-mono text-xs text-muted">{FILE_NAME}</span>
                <div className="flex items-center gap-1">
                  <IconButton as="a" href={url} download={FILE_NAME} label="Download resume">
                    <FiDownload size={14} />
                  </IconButton>
                  <IconButton label="Close" onClick={() => setExpanded(false)}>
                    <FiX size={15} />
                  </IconButton>
                </div>
              </div>
              <div className="mx-3 mb-3 flex-1 overflow-hidden rounded-2xl bg-white">
                <iframe title="Resume (expanded)" src={`${url}#navpanes=0&view=FitH`} className="block h-full w-full" />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </Section>
  );
}

function Fact({ icon, label, children }) {
  return (
    <li className="flex gap-3">
      <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-lg border border-border text-muted">{icon}</span>
      <div>
        <p className="eyebrow !text-[10px]">{label}</p>
        <p className="mt-0.5 leading-snug text-ink">{children}</p>
      </div>
    </li>
  );
}

function IconButton({ as: Tag = "button", label, children, ...props }) {
  return (
    <Tag
      aria-label={label}
      title={label}
      className="grid h-8 w-8 place-items-center rounded-full text-muted transition-colors hover:bg-violet-glow/10 hover:text-ink"
      {...props}
    >
      {children}
    </Tag>
  );
}
