"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { TrendingUp, Download, FileText, Eye, Lock } from "lucide-react";
import { AiBadge, Card, PageHeader, SectionHeader, StatCard } from "@/components/ui";
import { BlurFade } from "@/components/motion";
import { SpeciesIcon } from "@/components/SpeciesIcon";
import { impact } from "@/lib/data";

function StoryCard({ story }: { story: (typeof impact.stories)[number] }) {
  const [mode, setMode] = useState<"public" | "private">("public");
  return (
    <Card className="overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between gap-3 border-b border-sand/50 p-4">
        <div className="flex items-center gap-3">
          <SpeciesIcon species={story.title.includes("squirrel") ? "squirrel" : story.title.includes("owl") ? "owl" : "pelican"} size="sm" />
          <div>
            <p className="font-semibold text-charcoal">{story.title}</p>
            <p className="text-xs text-ink-soft">Patient #{story.patient}</p>
          </div>
        </div>
        <div className="flex overflow-hidden rounded-lg border border-sand/80 text-xs font-medium shadow-sm">
          <button
            onClick={() => setMode("public")}
            className={`flex items-center gap-1.5 px-3 py-1.5 transition-colors ${
              mode === "public" ? "bg-forest text-white" : "bg-white text-ink-soft hover:bg-sage-light"
            }`}
          >
            <Eye size={11} /> Donor-safe
          </button>
          <button
            onClick={() => setMode("private")}
            className={`flex items-center gap-1.5 px-3 py-1.5 transition-colors ${
              mode === "private" ? "bg-forest text-white" : "bg-white text-ink-soft hover:bg-sage-light"
            }`}
          >
            <Lock size={11} /> Private
          </button>
        </div>
      </div>

      <div className="p-4">
        {mode === "public" ? (
          <motion.div
            key="public"
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
          >
            <p className="text-sm leading-relaxed text-charcoal">{story.publicStory}</p>
            <div className="mt-3 flex items-center gap-2">
              <AiBadge />
              <button className="rounded-md bg-forest px-3 py-1.5 text-xs font-medium text-white hover:bg-forest-deep transition-colors">
                Approve for newsletter
              </button>
              <button className="rounded-md border border-sand/80 bg-white px-3 py-1.5 text-xs font-medium text-forest hover:bg-sage-light transition-colors">
                Edit
              </button>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="private"
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
            className="rounded-lg border border-sand/60 bg-cream p-3 font-mono text-xs leading-relaxed text-ink-soft"
          >
            <span className="mb-1 block text-[10px] font-bold tracking-widest text-rust uppercase">Internal only — never public</span>
            {story.privateNote}
          </motion.div>
        )}
      </div>
    </Card>
  );
}

export default function ImpactDashboard() {
  const maxSpecies = Math.max(...impact.speciesBreakdown.map((s) => s.count));
  const maxReason  = Math.max(...impact.topIntakeReasons.map((r) => r.count));

  return (
    <BlurFade>
      <PageHeader
        title="Impact"
        subtitle={`${impact.month} · operations data → funding, stories, and agency reports`}
        action={
          <div className="flex gap-2">
            <button className="inline-flex items-center gap-2 rounded-lg border border-sand/80 bg-white px-3.5 py-2 text-sm font-medium text-forest hover:bg-sage-light transition-colors shadow-sm">
              <Download size={14} /> Export CSV
            </button>
            <button className="inline-flex items-center gap-2 rounded-lg bg-forest px-3.5 py-2 text-sm font-medium text-white hover:bg-forest-deep transition-colors shadow-sm">
              <FileText size={14} /> Monthly PDF
            </button>
          </div>
        }
      />

      {/* Hero stats */}
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <StatCard label="Animals admitted" value={impact.admitted} hint="this month"              icon={TrendingUp} />
        <StatCard label="Released"         value={impact.released} hint={`${impact.releaseRate}% release rate`} tone="good" icon={TrendingUp} />
        <StatCard label="Species helped"   value={impact.speciesHelped}                           icon={TrendingUp} />
        <StatCard label="Volunteer hours"  value={impact.volunteerHours} hint={`${impact.transportsCompleted} transports`} icon={TrendingUp} />
      </div>

      <div className="mt-3 grid grid-cols-2 gap-3 lg:grid-cols-4">
        <StatCard label="In care now"      value={impact.inCare} />
        <StatCard label="Est. care value"  value={impact.careValue} hint="for grant reporting" />
        <Card className="col-span-2 flex items-center gap-4 p-4">
          <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-amber-light">
            <TrendingUp size={18} className="text-amber" />
          </div>
          <div>
            <p className="font-semibold text-forest">Top intake: orphaned juvenile</p>
            <p className="text-xs text-ink-soft mt-0.5">
              41 of 126 admissions — peak baby season. Consider a &ldquo;found a baby animal?&rdquo; education push.
            </p>
          </div>
        </Card>
      </div>

      <div className="mt-7 grid gap-7 lg:grid-cols-2">
        {/* Charts */}
        <div className="space-y-7">
          <div>
            <SectionHeader>Species breakdown</SectionHeader>
            <Card className="p-4 space-y-3">
              {impact.speciesBreakdown.map((s, i) => (
                <div key={s.species} className="flex items-center gap-3">
                  <SpeciesIcon species={s.species} size="sm" />
                  <span className="w-36 shrink-0 truncate text-sm text-charcoal">{s.species}</span>
                  <div className="h-2 flex-1 overflow-hidden rounded-full bg-sand/50">
                    <motion.div
                      className="h-full rounded-full bg-gradient-to-r from-forest to-moss progress-bar-fill"
                      initial={{ width: 0 }}
                      animate={{ width: `${(s.count / maxSpecies) * 100}%` }}
                      transition={{ delay: i * 0.06, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                    />
                  </div>
                  <span className="w-6 text-right text-sm font-semibold text-forest tabular-nums">{s.count}</span>
                </div>
              ))}
            </Card>
          </div>

          <div>
            <SectionHeader>Top intake reasons</SectionHeader>
            <Card className="p-4 space-y-3">
              {impact.topIntakeReasons.map((r, i) => (
                <div key={r.reason} className="flex items-center gap-3">
                  <span className="w-40 shrink-0 truncate text-sm text-charcoal">{r.reason}</span>
                  <div className="h-2 flex-1 overflow-hidden rounded-full bg-sand/50">
                    <motion.div
                      className="h-full rounded-full bg-gradient-to-r from-amber to-amber/60 progress-bar-fill"
                      initial={{ width: 0 }}
                      animate={{ width: `${(r.count / maxReason) * 100}%` }}
                      transition={{ delay: i * 0.06, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                    />
                  </div>
                  <span className="w-6 text-right text-sm font-semibold text-charcoal tabular-nums">{r.count}</span>
                </div>
              ))}
            </Card>
            <p className="mt-2 text-xs text-ink-soft">
              *Release rate excludes patients currently in care. Full methodology in agency report.
            </p>
          </div>
        </div>

        {/* Stories */}
        <div>
          <SectionHeader>Donor-safe stories</SectionHeader>
          <div className="space-y-4">
            {impact.stories.map((s) => (
              <StoryCard key={s.id} story={s} />
            ))}
          </div>
        </div>
      </div>
    </BlurFade>
  );
}
