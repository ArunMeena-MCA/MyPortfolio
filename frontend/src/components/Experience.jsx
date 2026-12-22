import { professional } from "../config/data.js";
import { Section, SectionHeading, Badge, Timeline, TimelineItem } from "./Education.jsx";

export default function Experience() {
  return (
    <Section id="experience">
      <SectionHeading eyebrow="Experience" title="Where I've worked" />
      <Timeline>
        {professional.map((job, i) => (
          <TimelineItem key={job.id} delay={i * 0.08}>
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <h3 className="text-lg font-medium tracking-tight text-ink">{job.role}</h3>
              <span className="font-mono text-xs text-muted">{job.duration}</span>
            </div>
            <p className="mt-1 text-sm">
              <span className="font-semibold text-cyan-glow">{job.company}</span>
              <span className="text-muted"> · {job.location}</span>
            </p>
            <p className="mt-4 text-[15px] leading-relaxed text-muted">{job.description}</p>

            {job.highlights?.length > 0 && (
              <ul className="mt-5 space-y-2.5">
                {job.highlights.map((h, idx) => (
                  <li key={idx} className="flex gap-3 text-[15px] leading-relaxed text-ink/85">
                    <span className="mt-[11px] h-px w-3 shrink-0 bg-gradient-to-r from-cyan-glow to-violet-glow" />
                    {h}
                  </li>
                ))}
              </ul>
            )}

            <div className="mt-6 flex flex-wrap gap-1.5">
              {job.tech.map((t) => (
                <Badge key={t}>{t}</Badge>
              ))}
            </div>
          </TimelineItem>
        ))}
      </Timeline>
    </Section>
  );
}
