import { motion } from "framer-motion";
import { FiAward } from "react-icons/fi";
import { educational_details } from "../config/data.js";

export const EASE = [0.22, 1, 0.36, 1];

// Shared reveal used by every section: short rise, no sideways slides.
export const reveal = (delay = 0) => ({
  initial: { opacity: 0, y: 18 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "0px 0px -10% 0px" },
  transition: { duration: 0.7, delay, ease: EASE },
});

export default function Education() {
  return (
    <Section id="education">
      <SectionHeading title="Education" />
      <Timeline>
        {educational_details.map((edu, i) => (
          <TimelineItem key={edu.id} delay={i * 0.08}>
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <h3 className="text-lg font-medium tracking-tight text-ink">{edu.degree}</h3>
              <span className="font-mono text-xs text-muted">{edu.duration}</span>
            </div>
            <p className="mt-1 text-sm font-semibold text-violet-glow">{edu.institution}</p>
            <p className="mt-4 text-[15px] leading-relaxed text-muted">{edu.description}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {edu.score && <Badge>{edu.score}</Badge>}
              {edu.highlight && (
                <Badge accent>
                  <FiAward className="mr-1.5" size={12} />
                  {edu.highlight}
                </Badge>
              )}
            </div>
          </TimelineItem>
        ))}
      </Timeline>
    </Section>
  );
}

export function Section({ id, children, className = "", wide = false }) {
  return (
    <section id={id} className={`relative mx-auto scroll-mt-20 px-6 py-24 sm:py-28 ${wide ? "max-w-6xl" : "max-w-5xl"} ${className}`}>
      {children}
    </section>
  );
}

export function SectionHeading({ index, eyebrow, title, action }) {
  return (
    <motion.div {...reveal()} className="border-t border-border pt-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow flex items-center gap-2">
            {index && <span className="text-gradient font-semibold">{index}</span>}
            {index && <span className="h-px w-6 bg-gradient-to-r from-cyan-glow via-violet-glow to-pink-glow" />}
            {eyebrow}
          </p>
          {title && <h2 className="mt-4 text-3xl font-semibold tracking-tight text-ink sm:text-[40px] sm:leading-[1.1]">{title}</h2>}
        </div>
        {action}
      </div>
    </motion.div>
  );
}

// Vertical rail with a node per entry (education, experience).
export function Timeline({ children }) {
  return <div className="relative mt-12 space-y-5 pl-6 before:absolute before:bottom-2 before:left-0 before:top-2 before:w-px before:bg-gradient-to-b before:from-cyan-glow/70 before:via-violet-glow/50 before:to-pink-glow/0 sm:pl-8">{children}</div>;
}

export function TimelineItem({ children, delay = 0 }) {
  return (
    <motion.article {...reveal(delay)} className="relative">
      <span className="absolute -left-[29.5px] top-8 h-3 w-3 rounded-full bg-gradient-to-br from-cyan-glow via-violet-glow to-pink-glow shadow-[0_0_14px_rgb(var(--c-violet)/0.7)] sm:-left-[37.5px]" />
      <div className="card spatial p-6 sm:p-7">{children}</div>
    </motion.article>
  );
}

export function Badge({ children, accent }) {
  return accent ? (
    <span className="inline-flex items-center rounded-md border border-cyan-glow/25 bg-cyan-glow/[0.08] px-2 py-0.5 font-mono text-[11px] text-cyan-glow">
      {children}
    </span>
  ) : (
    <span className="tag">{children}</span>
  );
}
