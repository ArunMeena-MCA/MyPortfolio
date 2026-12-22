import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { social_accounts, leetcode_manual_stats } from "../config/data.js";
import { fetchLeetCodeStats } from "../utils/api.js";
import StatsCard, { BigNumber } from "./StatsCard.jsx";

const leetcodeAccount = social_accounts.find((a) => a.id === "leetcode");

export default function LeetcodeProfile() {
  const [stats, setStats] = useState(null);
  const [status, setStatus] = useState("loading");

  useEffect(() => {
    fetchLeetCodeStats()
      .then((data) => {
        setStats(data);
        setStatus(data.source || "live");
      })
      .catch(() => {
        setStats(leetcode_manual_stats);
        setStatus("manual");
      });
  }, []);

  if (!leetcodeAccount) return null;

  const display = stats || leetcode_manual_stats;

  return (
    <StatsCard platform="LeetCode" href={leetcodeAccount.url} status={status}>
      {display.totalQuestions ? (
        <div className="mt-8">
          <DifficultyBar label="Total" barColor="bg-gradient-to-r from-cyan-glow to-violet-glow" solved={display.totalSolved} total={display.totalQuestions} />
        </div>
      ) : (
        !!display.totalSolved && <BigNumber value={display.totalSolved} label="problems solved" />
      )}

      <div className="mt-8 space-y-4">
        <DifficultyBar label="Easy" barColor="bg-mint" solved={display.easy?.solved} total={display.easy?.total} of={display.totalSolved} />
        <DifficultyBar label="Medium" barColor="bg-amber-400" solved={display.medium?.solved} total={display.medium?.total} of={display.totalSolved} />
        <DifficultyBar label="Hard" barColor="bg-rose-400" solved={display.hard?.solved} total={display.hard?.total} of={display.totalSolved} />
      </div>

      {display.ranking && (
        <p className="mt-auto pt-6 font-mono text-xs text-muted">Global rank #{Number(display.ranking).toLocaleString()}</p>
      )}
    </StatsCard>
  );
}

// Without a known question total (manual data), the bar shows this difficulty's
// share of all problems solved instead of progress against the total.
function DifficultyBar({ label, barColor, solved = 0, total = 0, of = 0 }) {
  const base = total || of;
  const pct = base ? Math.min(100, Math.round((solved / base) * 100)) : 0;
  return (
    <div>
      <div className="mb-2 flex items-baseline justify-between">
        <span className="text-sm text-muted">{label}</span>
        <span className="font-mono text-sm tabular-nums text-ink">
          {solved}
          {total ? <span className="text-muted"> / {total}</span> : null}
        </span>
      </div>
      <div className="h-1 w-full overflow-hidden rounded-full bg-border/70">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${pct}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
          className={`h-full rounded-full ${barColor}`}
        />
      </div>
    </div>
  );
}
