"use client";

import Link from "next/link";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  AlertTriangle, AlertCircle, Info, ChevronRight,
  Check, RefreshCw, ShieldCheck,
} from "lucide-react";
import { Card, PageHeader, SectionHeader } from "@/components/ui";
import { BlurFade, NumberTicker } from "@/components/motion";
import { dataHealth, type IssueSeverity } from "@/lib/data";
import { cn } from "@/lib/utils";

// ─── Animated score ring ──────────────────────────────────────────────────────

function ScoreRing({ score }: { score: number }) {
  const R = 52;
  const circ = 2 * Math.PI * R;
  const fill = (score / 100) * circ;
  const color = score >= 90 ? "#6F8F72" : score >= 75 ? "#C9903A" : "#B75D4A";

  return (
    <div className="relative flex items-center justify-center">
      <svg width="136" height="136" viewBox="0 0 136 136">
        {/* Track */}
        <circle cx="68" cy="68" r={R} fill="none" stroke="#E3DDD4" strokeWidth="10" />
        {/* Fill */}
        <motion.circle
          cx="68" cy="68" r={R}
          fill="none"
          stroke={color}
          strokeWidth="10"
          strokeLinecap="round"
          strokeDasharray={`${circ}`}
          initial={{ strokeDashoffset: circ }}
          animate={{ strokeDashoffset: circ - fill }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
          transform="rotate(-90 68 68)"
        />
      </svg>
      <div className="absolute flex flex-col items-center">
        <p className="text-3xl font-bold tabular-nums" style={{ color }}>{score}%</p>
        <p className="text-[10px] font-semibold tracking-widest text-ink-soft uppercase">Score</p>
      </div>
    </div>
  );
}

// ─── Issue card ───────────────────────────────────────────────────────────────

const severityStyle: Record<IssueSeverity, { border: string; bg: string; icon: React.ElementType; iconClass: string; badge: string }> = {
  critical: { border: "border-rust/30", bg: "bg-rust-light/40", icon: AlertCircle, iconClass: "text-rust", badge: "bg-rust-light text-rust" },
  warning:  { border: "border-amber/30", bg: "bg-amber-light/40", icon: AlertTriangle, iconClass: "text-amber", badge: "bg-amber-light text-amber" },
  info:     { border: "border-sand/60", bg: "bg-cream/60", icon: Info, iconClass: "text-ink-soft", badge: "bg-sand/60 text-ink-soft" },
};

function IssueCard({ issue, onResolve }: { issue: typeof dataHealth.issues[0]; onResolve: (id: string) => void }) {
  const s = severityStyle[issue.severity];
  const Icon = s.icon;
  const [expanded, setExpanded] = useState(false);

  return (
    <div className={cn("rounded-2xl border p-4", s.border, s.bg)}>
      <div className="flex items-start gap-3">
        <div className={cn("flex size-9 shrink-0 items-center justify-center rounded-xl border", s.border, "bg-white/70")}>
          <Icon size={16} className={s.iconClass} />
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-2 flex-wrap">
            <p className="font-semibold text-charcoal">{issue.title}</p>
            <span className={cn("shrink-0 rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase", s.badge)}>
              {issue.severity}
            </span>
          </div>
          <p className="mt-1 text-sm text-ink-soft">{issue.description}</p>

          <button
            onClick={() => setExpanded((v) => !v)}
            className="mt-2 text-xs font-medium text-moss hover:underline"
          >
            {expanded ? "Hide" : `Show ${issue.count} affected record${issue.count !== 1 ? "s" : ""}`}
          </button>

          <AnimatePresence>
            {expanded && (
              <motion.ul
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="mt-2 space-y-1 overflow-hidden"
              >
                {issue.affectedRefs.map((ref) => (
                  <li key={ref} className="flex items-center gap-1.5 text-xs text-ink-soft">
                    <span className="size-1.5 shrink-0 rounded-full bg-sand/80" />
                    {ref}
                  </li>
                ))}
              </motion.ul>
            )}
          </AnimatePresence>
        </div>
      </div>

      <div className="mt-3 flex items-center gap-2 border-t border-white/40 pt-3">
        {issue.fixRoute ? (
          <Link
            href={issue.fixRoute}
            className="flex items-center gap-1.5 rounded-xl bg-forest px-3 py-1.5 text-xs font-semibold text-white hover:bg-forest-deep transition-colors"
          >
            Fix now <ChevronRight size={11} />
          </Link>
        ) : (
          <button className="flex items-center gap-1.5 rounded-xl bg-forest px-3 py-1.5 text-xs font-semibold text-white hover:bg-forest-deep transition-colors">
            Review <ChevronRight size={11} />
          </button>
        )}
        <button
          onClick={() => onResolve(issue.id)}
          className="flex items-center gap-1.5 rounded-xl border border-white/50 bg-white/60 px-3 py-1.5 text-xs font-medium text-ink-soft hover:bg-white/80 transition-colors"
        >
          <Check size={11} /> Mark resolved
        </button>
      </div>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function DataHealthPage() {
  const [resolved, setResolved] = useState<Set<string>>(new Set());

  function resolve(id: string) {
    setResolved((prev) => new Set([...prev, id]));
  }

  const activeIssues = dataHealth.issues.filter((i) => !resolved.has(i.id));
  const criticalCount = activeIssues.filter((i) => i.severity === "critical").length;
  const warningCount  = activeIssues.filter((i) => i.severity === "warning").length;
  const infoCount     = activeIssues.filter((i) => i.severity === "info").length;

  const adjustedScore = Math.min(100, dataHealth.score + resolved.size * 4);

  return (
    <BlurFade>
      <PageHeader
        title="Data Health"
        subtitle="Clean data = reliable reports and accurate agency filings."
        action={
          <button className="inline-flex items-center gap-2 rounded-lg border border-sand/80 bg-white px-3.5 py-2 text-sm font-medium text-forest hover:bg-sage-light transition-colors shadow-sm">
            <RefreshCw size={14} /> Re-scan
          </button>
        }
      />

      {/* Score hero */}
      <Card className="mb-6 p-6">
        <div className="flex flex-wrap items-center gap-8">
          <ScoreRing score={adjustedScore} />
          <div className="flex-1 min-w-48">
            <h2 className="text-xl font-semibold text-forest">
              {adjustedScore >= 95 ? "Excellent — all clear" : adjustedScore >= 85 ? "Good — minor issues" : "Needs attention"}
            </h2>
            <p className="mt-1 text-sm text-ink-soft">
              {activeIssues.length > 0
                ? `${activeIssues.length} record${activeIssues.length !== 1 ? "s" : ""} need attention before your annual report is complete.`
                : "All issues resolved. Your data is report-ready."}
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              {criticalCount > 0 && (
                <span className="flex items-center gap-1.5 rounded-full bg-rust-light px-3 py-1.5 text-xs font-semibold text-rust">
                  <AlertCircle size={11} /> {criticalCount} critical
                </span>
              )}
              {warningCount > 0 && (
                <span className="flex items-center gap-1.5 rounded-full bg-amber-light px-3 py-1.5 text-xs font-semibold text-amber">
                  <AlertTriangle size={11} /> {warningCount} warning{warningCount !== 1 ? "s" : ""}
                </span>
              )}
              {infoCount > 0 && (
                <span className="flex items-center gap-1.5 rounded-full border border-sand/70 bg-white px-3 py-1.5 text-xs font-semibold text-ink-soft">
                  <Info size={11} /> {infoCount} info
                </span>
              )}
              {activeIssues.length === 0 && (
                <span className="flex items-center gap-1.5 rounded-full bg-[#EBF2E7] px-3 py-1.5 text-xs font-semibold text-[#3E6B2C]">
                  <ShieldCheck size={11} /> All clear
                </span>
              )}
            </div>
          </div>

          {/* Score breakdown */}
          <div className="hidden lg:grid grid-cols-3 gap-3 shrink-0">
            {[
              { label: "Records", value: 126, sub: "total patients" },
              { label: "Clean",   value: 114, sub: "fully complete" },
              { label: "Issues",  value: activeIssues.length, sub: "need attention" },
            ].map(({ label, value, sub }) => (
              <div key={label} className="flex flex-col items-center rounded-xl border border-sand/60 bg-cream/60 px-4 py-3 text-center">
                <p className="text-2xl font-bold text-forest tabular-nums">{value}</p>
                <p className="text-xs font-semibold text-charcoal">{label}</p>
                <p className="text-[10px] text-ink-soft">{sub}</p>
              </div>
            ))}
          </div>
        </div>
      </Card>

      {/* Issues */}
      {activeIssues.length > 0 ? (
        <div>
          <SectionHeader>Issues to resolve</SectionHeader>
          <div className="grid gap-4 sm:grid-cols-2">
            <AnimatePresence>
              {activeIssues.map((issue) => (
                <motion.div key={issue.id} layout exit={{ opacity: 0, scale: 0.97 }} transition={{ duration: 0.2 }}>
                  <IssueCard issue={issue} onResolve={resolve} />
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      ) : (
        <Card className="flex flex-col items-center gap-3 py-14 text-center">
          <div className="flex size-14 items-center justify-center rounded-full bg-[#EBF2E7]">
            <ShieldCheck size={24} className="text-moss" />
          </div>
          <p className="text-lg font-semibold text-forest">All issues resolved</p>
          <p className="text-sm text-ink-soft">Your data is clean and ready for annual reporting.</p>
          <Link href="/reports" className="mt-2 rounded-xl bg-forest px-4 py-2.5 text-sm font-semibold text-white hover:bg-forest-deep transition-colors">
            Generate annual report
          </Link>
        </Card>
      )}
    </BlurFade>
  );
}
