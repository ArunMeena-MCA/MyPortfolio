import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiGithub, FiArrowUpRight } from "react-icons/fi";
import { projects } from "../config/data.js";
import { Section, SectionHeading, reveal } from "./Education.jsx";
import ProjectModal from "./ProjectModal.jsx";

export default function Projects() {
  const [active, setActive] = useState(null);

  return (
    <Section id="projects" wide>
      <SectionHeading title="Projects I've built" />

      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((p, i) => {
          const coverImage = p.images?.[0] || p.thumbnail;

          return (
            <motion.div key={p.id} {...reveal((i % 3) * 0.06)} className="flex">
            <button
              onClick={() => setActive(p)}
              className="card spatial group flex w-full flex-col overflow-hidden text-left"
            >
              <div className="relative m-2 aspect-[16/10] overflow-hidden rounded-2xl bg-panel">
                <img
                  src={coverImage}
                  alt={p.title}
                  loading="lazy"
                  onError={(e) => (e.target.style.display = "none")}
                  className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              </div>

              <div className="flex flex-1 flex-col px-5 pb-5 pt-3">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="text-[15px] font-medium leading-snug tracking-tight text-ink">{p.title}</h3>
                  <FiArrowUpRight
                    size={16}
                    className="mt-0.5 shrink-0 text-muted transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-cyan-glow"
                  />
                </div>
                <p className="mt-2 line-clamp-3 flex-1 text-sm leading-relaxed text-muted">{p.shortDescription}</p>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {p.tech.slice(0, 3).map((t) => (
                    <span key={t} className="tag">
                      {t}
                    </span>
                  ))}
                  {p.tech.length > 3 && <span className="tag">+{p.tech.length - 3}</span>}
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-border pt-4 font-mono text-[11px] text-muted">
                  <span className="uppercase tracking-label text-violet-glow">{p.builtAt}</span>
                  <span className="flex items-center gap-3">
                    {p.github && (
                      <span className="flex items-center gap-1">
                        <FiGithub size={12} /> Code
                      </span>
                    )}
                    {p.liveLink && (
                      <span className="flex items-center gap-1.5 text-mint">
                        <span className="h-1.5 w-1.5 rounded-full bg-mint" /> Live
                      </span>
                    )}
                  </span>
                </div>
              </div>
            </button>
            </motion.div>
          );
        })}
      </div>

      <AnimatePresence>{active && <ProjectModal key={active.id} project={active} onClose={() => setActive(null)} />}</AnimatePresence>
    </Section>
  );
}
