import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { gfg_profile_url, gfg_manual_stats } from "../config/data.js";
import { fetchGfgStats } from "../utils/api.js";
import StatsCard, { BigNumber } from "./StatsCard.jsx";

export default function GfgProfile() {
  const [stats, setStats] = useState(null);
  const [status, setStatus] = useState("loading");

  useEffect(() => {
    fetchGfgStats()
      .then((data) => {
        setStats(data);
        setStatus(data.source || "live");
      })
      .catch(() => {
        setStats(gfg_manual_stats);
        setStatus("manual");
      });
  }, []);

  if (!gfg_profile_url) return null;

  const display = stats || gfg_manual_stats;

  const bars = [
    { label: "School", value: display.school, color: "bg-violet-glow" },
    { label: "Basic", value: display.basic, color: "bg-cyan-glow" },
    { label: "Easy", value: display.easy, color: "bg-mint" },
    { label: "Medium", value: display.medium, color: "bg-amber-400" },
    { label: "Hard", value: display.hard, color: "bg-rose-400" },
  ].filter((b) => b.value > 0); // skip empty categories (e.g. School: 0)
  const maxValue = Math.max(1, ...bars.map((b) => b.value || 0));

  return (
    <StatsCard id="gfg" platform="GeeksforGeeks" href={gfg_profile_url} status={status} delay={0.08}>
      {!!display.totalSolved && <BigNumber value={display.totalSolved} label="problems solved" />}

      <div className="mt-8 space-y-3.5">
        {bars.map((b) => (
          <div key={b.label} className="grid grid-cols-[64px_1fr_32px] items-center gap-3">
            <span className="text-sm text-muted">{b.label}</span>
            <div className="h-1 overflow-hidden rounded-full bg-border/70">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: `${((b.value || 0) / maxValue) * 100}%` }}
                viewport={{ once: true }}
                transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
                className={`h-full rounded-full ${b.color}`}
              />
            </div>
            <span className="text-right font-mono text-sm tabular-nums text-ink">{b.value || 0}</span>
          </div>
        ))}
      </div>

      {(display.codingScore || display.instituteRank) && (
        <div className="mt-auto flex flex-wrap gap-x-6 gap-y-1 pt-6 font-mono text-xs text-muted">
          {display.codingScore ? <span>Coding score {display.codingScore}</span> : null}
        </div>
      )}
    </StatsCard>
  );
}
