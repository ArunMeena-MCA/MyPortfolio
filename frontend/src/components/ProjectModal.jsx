import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FiX, FiGithub, FiArrowUpRight, FiChevronLeft, FiChevronRight, FiUser, FiClock } from "react-icons/fi";
import { Badge } from "./Education.jsx";

// Layout: a fixed header (title, meta, close) above one scrolling body. Every
// block in the body shares the same horizontal inset, and the image controls
// sit in their own row under the image instead of on top of it.
export default function ProjectModal({ project, onClose }) {
  const images = (project.images && project.images.length > 0 ? project.images : [project.thumbnail]).filter(Boolean);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const currentImage = images[activeImageIndex] || project.thumbnail;
  const many = images.length > 1;

  const goToPrevious = () => setActiveImageIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  const goToNext = () => setActiveImageIndex((prev) => (prev + 1) % images.length);

  // Esc closes; arrow keys page through images.
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (many && e.key === "ArrowLeft") goToPrevious();
      if (many && e.key === "ArrowRight") goToNext();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  // Keep the page behind still while the panel is open.
  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-void/40 p-3 backdrop-blur-xl sm:p-6"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.97, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.98, y: 6 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        role="dialog"
        aria-modal="true"
        aria-label={project.title}
        onClick={(e) => e.stopPropagation()}
        className="glass-strong flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl"
      >
        {/* Header */}
        <header className="flex shrink-0 items-start justify-between gap-4 border-b border-border px-5 py-4 sm:px-8 sm:py-5">
          <div className="min-w-0">
            <h3 className="text-lg font-semibold leading-snug tracking-tight text-ink sm:text-2xl">{project.title}</h3>
            <div className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[11px] text-muted">
              {project.builtAt && <span className="uppercase tracking-label text-violet-glow">{project.builtAt}</span>}
              {project.role && (
                <span className="flex items-center gap-1.5">
                  <FiUser size={12} /> {project.role}
                </span>
              )}
              {project.duration && (
                <span className="flex items-center gap-1.5">
                  <FiClock size={12} /> {project.duration}
                </span>
              )}
            </div>
          </div>
          <button onClick={onClose} aria-label="Close" className="btn-ghost !h-9 !w-9 shrink-0 !p-0">
            <FiX size={17} />
          </button>
        </header>

        {/* Scrolling body */}
        <div className="scroll-thin min-h-0 flex-1 overflow-y-auto">
          {/* Media */}
          {/* Image and its control row are 80% of the padded body width (so
              80% of the height too, since the frame keeps its 16:10 shape). */}
          <div className="px-5 pt-5 sm:px-8 sm:pt-6">
            <div className="mx-auto w-4/5">
            <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-border bg-panel/60">
              <AnimatePresence initial={false} mode="wait">
                <motion.img
                  key={currentImage}
                  src={currentImage}
                  alt={`${project.title} — image ${activeImageIndex + 1}`}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  onError={(e) => (e.target.style.display = "none")}
                  className="absolute inset-0 h-full w-full object-contain"
                />
              </AnimatePresence>
            </div>

            {many && (
              <div className="mt-3 flex items-center gap-3">
                <div className="flex min-w-0 flex-1 gap-2 overflow-x-auto py-1 pl-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                  {images.map((image, index) => (
                    <button
                      key={`${project.id}-${index}`}
                      type="button"
                      onClick={() => setActiveImageIndex(index)}
                      aria-label={`Show image ${index + 1}`}
                      aria-current={index === activeImageIndex}
                      className={`aspect-[16/10] h-12 shrink-0 overflow-hidden rounded-lg border bg-panel/60 transition-all duration-200 ${
                        index === activeImageIndex
                          ? "border-violet-glow opacity-100 ring-2 ring-violet-glow/30"
                          : "border-border opacity-55 hover:opacity-100"
                      }`}
                    >
                      <img src={image} alt="" className="h-full w-full object-cover object-top" />
                    </button>
                  ))}
                </div>

                <div className="flex shrink-0 items-center gap-1.5">
                  <button type="button" onClick={goToPrevious} aria-label="Previous image" className="btn-ghost !h-9 !w-9 !p-0">
                    <FiChevronLeft size={17} />
                  </button>
                  <span className="w-12 text-center font-mono text-xs tabular-nums text-muted">
                    {activeImageIndex + 1} / {images.length}
                  </span>
                  <button type="button" onClick={goToNext} aria-label="Next image" className="btn-ghost !h-9 !w-9 !p-0">
                    <FiChevronRight size={17} />
                  </button>
                </div>
              </div>
            )}
            </div>
          </div>

          {/* Details */}
          <div className="space-y-7 px-5 pb-7 pt-6 sm:px-8 sm:pb-8">
            <p className="text-[15px] leading-relaxed text-ink/85">{project.fullDescription}</p>

            {project.highlights?.length > 0 && (
              <Block title="Highlights">
                <ul className="space-y-3">
                  {project.highlights.map((h, i) => (
                    <li key={i} className="flex gap-3 text-[15px] leading-relaxed text-ink/85">
                      <span className="mt-[11px] h-px w-3 shrink-0 bg-gradient-to-r from-cyan-glow to-violet-glow" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </Block>
            )}

            {project.architecture && (
              <Block title="Architecture">
                <p className="text-[15px] leading-relaxed text-ink/85">{project.architecture}</p>
              </Block>
            )}

            <Block title="Tech Stack">
              <div className="flex flex-wrap gap-1.5">
                {project.tech.map((t) => (
                  <Badge key={t}>{t}</Badge>
                ))}
              </div>
            </Block>

            {(project.github || project.liveLink) && (
              <div className="flex flex-wrap gap-3 border-t border-border pt-6">
                {project.github && (
                  <a href={project.github} target="_blank" rel="noopener noreferrer" className="btn-ghost">
                    <FiGithub /> View Code
                  </a>
                )}
                {project.liveLink && (
                  <a href={project.liveLink} target="_blank" rel="noopener noreferrer" className="btn-primary group">
                    Live Demo
                    <FiArrowUpRight className="transition-transform duration-300 group-hover:-translate-y-px group-hover:translate-x-px" />
                  </a>
                )}
              </div>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

function Block({ title, children }) {
  return (
    <section className="border-t border-border pt-6">
      <p className="eyebrow mb-3.5">{title}</p>
      {children}
    </section>
  );
}
