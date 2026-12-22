import { motion } from "framer-motion";
import { FiArrowUpRight } from "react-icons/fi";
import { reveal } from "./Education.jsx";

// Data-source status shown as a small coloured dot + label.
export const STATUS_META = {
  loading: { label: "Loading…", dot: "bg-muted/60" },
  live: { label: "Live data", dot: "bg-mint" },
  cache: { label: "Live", dot: "bg-cyan-glow" },
  "stale-cache": { label: "Last known data (live fetch failed)", dot: "bg-amber-400" },
  manual: { label: "Manually updated", dot: "bg-amber-400" },
};

// Shared frame for the LeetCode and GeeksforGeeks cards.
export default function StatsCard({ id, platform, href, status, delay = 0, children }) {
  const meta = STATUS_META[status] || STATUS_META.manual;
  return (
    <motion.div id={id} {...reveal(delay)} className="flex">
      <div className="card spatial flex w-full flex-col p-6 sm:p-7">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="text-base font-medium tracking-tight text-ink">{platform}</h3>
          <p className="mt-1.5 flex items-center gap-2 text-xs text-muted">
            <span className={`h-1.5 w-1.5 rounded-full ${meta.dot}`} />
            {meta.label}
          </p>
        </div>
        <a href={href} target="_blank" rel="noopener noreferrer" className="btn-ghost btn-sm group">
          Profile
          <FiArrowUpRight size={13} className="transition-transform duration-300 group-hover:-translate-y-px group-hover:translate-x-px" />
        </a>
      </div>
      {children}
      </div>
    </motion.div>
  );
}

export function BigNumber({ value, label }) {
  return (
    <p className="mt-8 flex items-baseline gap-3">
      <span className="text-gradient text-5xl font-semibold tabular-nums tracking-tightest">{value}</span>
      <span className="text-sm text-muted">{label}</span>
    </p>
  );
}
