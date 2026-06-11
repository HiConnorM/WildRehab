"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Star, Download, Calendar, Loader2, Check, Search,
  AlertCircle, FileText, Clock,
} from "lucide-react";
import { Card, PageHeader, SectionHeader } from "@/components/ui";
import { BlurFade } from "@/components/motion";
import { reports, type ReportCategory, type ReportDef } from "@/lib/data";
import { cn } from "@/lib/utils";

// ─── Types ────────────────────────────────────────────────────────────────────

type Tab = "Library" | "Generated" | "Scheduled";

const FORMAT_COLOURS: Record<string, string> = {
  PDF:    "bg-rust-light text-rust",
  CSV:    "bg-[#EBF2E7] text-[#3E6B2C]",
  Agency: "bg-[#EAF1F8] text-[#3B6FA0]",
};

const ALL_CATEGORIES: ReportCategory[] = [
  "Annual / Agency", "Overview", "Disposition", "Patient Care",
  "Location", "Rescue Inbox", "People", "Controlled Substances", "Impact",
];

// ─── Report card ─────────────────────────────────────────────────────────────

function ReportCard({ report }: { report: ReportDef }) {
  const [fav, setFav]       = useState(report.favorite);
  const [running, setRunning] = useState(false);
  const [done, setDone]     = useState(false);

  function run() {
    setRunning(true);
    setTimeout(() => { setRunning(false); setDone(true); }, 1400);
    setTimeout(() => setDone(false), 4000);
  }

  return (
    <div className="flex flex-col gap-3 rounded-2xl border border-sand/60 bg-white p-4 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <p className="font-semibold text-charcoal leading-snug">{report.name}</p>
          {report.agencyDeadline && (
            <span className="mt-1 inline-flex items-center gap-1 rounded-full bg-rust-light px-2 py-0.5 text-[10px] font-semibold text-rust">
              <AlertCircle size={9} /> Due {report.agencyDeadline}
            </span>
          )}
        </div>
        <button
          onClick={() => setFav((v) => !v)}
          className="shrink-0 rounded-lg p-1.5 transition-colors hover:bg-cream"
          aria-label={fav ? "Remove from favorites" : "Add to favorites"}
        >
          <Star size={15} className={cn("transition-colors", fav ? "fill-amber stroke-amber" : "stroke-sand")} />
        </button>
      </div>

      <p className="text-xs leading-relaxed text-ink-soft">{report.description}</p>

      <div className="flex flex-wrap items-center gap-1.5">
        {report.formats.map((f) => (
          <span key={f} className={cn("rounded-full px-2 py-0.5 text-[10px] font-semibold", FORMAT_COLOURS[f])}>
            {f}
          </span>
        ))}
        {report.lastGenerated && (
          <span className="ml-auto flex items-center gap-1 text-[10px] text-ink-soft">
            <Clock size={9} /> {report.lastGenerated}
          </span>
        )}
      </div>

      <div className="flex items-center gap-2 border-t border-sand/50 pt-3">
        <button
          onClick={run}
          disabled={running}
          className="flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-forest py-2 text-xs font-semibold text-white hover:bg-forest-deep transition-colors disabled:opacity-60"
        >
          {done
            ? <><Check size={12} /> Generated</>
            : running
              ? <><Loader2 size={12} className="animate-spin" /> Running...</>
              : "Run report"}
        </button>
        {report.schedulable && (
          <button className="flex items-center gap-1.5 rounded-xl border border-sand/70 bg-white px-3 py-2 text-xs font-medium text-ink-soft hover:bg-cream transition-colors">
            <Calendar size={12} /> Schedule
          </button>
        )}
        <button className="flex items-center gap-1.5 rounded-xl border border-sand/70 bg-white px-3 py-2 text-xs font-medium text-ink-soft hover:bg-cream transition-colors">
          <Download size={12} />
        </button>
      </div>
    </div>
  );
}

// ─── Tabs ─────────────────────────────────────────────────────────────────────

function GeneratedTab() {
  const generated = reports.filter((r) => r.lastGenerated);
  return (
    <div className="space-y-2">
      {generated.map((r) => (
        <div key={r.id} className="flex items-center gap-4 rounded-xl border border-sand/60 bg-white px-4 py-3 shadow-sm">
          <FileText size={15} className="shrink-0 text-moss" />
          <div className="min-w-0 flex-1">
            <p className="text-sm font-medium text-charcoal">{r.name}</p>
            <p className="text-xs text-ink-soft">{r.category}</p>
          </div>
          <div className="flex items-center gap-1 text-xs text-ink-soft shrink-0">
            <Clock size={11} /> {r.lastGenerated}
          </div>
          <div className="flex gap-1.5 shrink-0">
            {r.formats.map((f) => (
              <span key={f} className={cn("rounded-full px-2 py-0.5 text-[10px] font-semibold", FORMAT_COLOURS[f])}>
                {f}
              </span>
            ))}
          </div>
          <button className="rounded-lg border border-sand/70 bg-white p-1.5 text-ink-soft hover:bg-cream transition-colors">
            <Download size={13} />
          </button>
        </div>
      ))}
    </div>
  );
}

function ScheduledTab() {
  const schedulable = reports.filter((r) => r.schedulable);
  return (
    <div className="space-y-2">
      {schedulable.map((r) => (
        <div key={r.id} className="flex items-center gap-4 rounded-xl border border-sand/60 bg-white px-4 py-3 shadow-sm">
          <Calendar size={15} className="shrink-0 text-amber" />
          <div className="min-w-0 flex-1">
            <p className="text-sm font-medium text-charcoal">{r.name}</p>
            <p className="text-xs text-ink-soft">Monthly on the 1st · PDF + CSV</p>
          </div>
          <span className="shrink-0 rounded-full bg-[#EBF2E7] px-2.5 py-0.5 text-[10px] font-semibold text-[#3E6B2C]">Active</span>
          <button className="shrink-0 rounded-lg border border-sand/70 bg-white px-2.5 py-1.5 text-xs font-medium text-ink-soft hover:bg-cream transition-colors">
            Edit
          </button>
        </div>
      ))}
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function ReportsPage() {
  const [tab, setTab]       = useState<Tab>("Library");
  const [query, setQuery]   = useState("");
  const [catFilter, setCat] = useState<ReportCategory | "All">("All");

  const favorites = reports.filter((r) => r.favorite);
  const agencyReports = reports.filter((r) => r.agencyDeadline);

  const filteredReports = reports.filter((r) => {
    const matchesCat = catFilter === "All" || r.category === catFilter;
    const matchesQ   = !query || r.name.toLowerCase().includes(query.toLowerCase()) || r.description.toLowerCase().includes(query.toLowerCase());
    return matchesCat && matchesQ;
  });

  const groupedFiltered = ALL_CATEGORIES.reduce<Record<ReportCategory, ReportDef[]>>((acc, cat) => {
    const items = filteredReports.filter((r) => r.category === cat);
    if (items.length) acc[cat] = items;
    return acc;
  }, {} as Record<ReportCategory, ReportDef[]>);

  return (
    <BlurFade>
      <PageHeader title="Reports" subtitle="Operational exports, agency filings, and impact summaries." />

      {/* Tabs */}
      <div className="mb-6 border-b border-sand/70">
        <div className="flex gap-0">
          {(["Library", "Generated", "Scheduled"] as Tab[]).map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={cn(
                "relative px-4 py-2.5 text-sm font-medium transition-colors",
                tab === t ? "text-forest" : "text-ink-soft hover:text-charcoal"
              )}
            >
              {t}
              {tab === t && (
                <motion.div layoutId="report-tab" className="absolute inset-x-0 bottom-0 h-0.5 bg-forest"
                  transition={{ type: "spring", stiffness: 420, damping: 38 }} />
              )}
            </button>
          ))}
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div key={tab} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -4 }} transition={{ duration: 0.18 }}>

          {tab === "Library" && (
            <div>
              {/* Agency deadlines */}
              {agencyReports.length > 0 && (
                <div className="mb-6">
                  <SectionHeader>Agency deadlines</SectionHeader>
                  <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    {agencyReports.map((r) => <ReportCard key={r.id} report={r} />)}
                  </div>
                </div>
              )}

              {/* Favorites */}
              {favorites.length > 0 && catFilter === "All" && !query && (
                <div className="mb-6">
                  <SectionHeader>Favorites</SectionHeader>
                  <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    {favorites.filter((r) => !r.agencyDeadline).map((r) => <ReportCard key={r.id} report={r} />)}
                  </div>
                </div>
              )}

              {/* Search + category filter */}
              <div className="mb-4 flex flex-wrap items-center gap-2">
                <div className="relative flex-1 min-w-52">
                  <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-soft" />
                  <input value={query} onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search reports..." className="input-field pl-9" />
                </div>
                <select
                  value={catFilter}
                  onChange={(e) => setCat(e.target.value as ReportCategory | "All")}
                  className="input-field w-auto"
                >
                  <option value="All">All categories</option>
                  {ALL_CATEGORIES.map((c) => <option key={c}>{c}</option>)}
                </select>
              </div>

              {/* All reports grouped */}
              {Object.entries(groupedFiltered).map(([cat, items]) => (
                <div key={cat} className="mb-7">
                  <SectionHeader>{cat}</SectionHeader>
                  <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    {items.map((r) => <ReportCard key={r.id} report={r} />)}
                  </div>
                </div>
              ))}

              {Object.keys(groupedFiltered).length === 0 && (
                <Card className="py-12 text-center">
                  <Search size={22} className="mx-auto mb-2 text-sand" />
                  <p className="text-sm text-ink-soft">No reports match &ldquo;{query}&rdquo;</p>
                </Card>
              )}
            </div>
          )}

          {tab === "Generated" && <GeneratedTab />}
          {tab === "Scheduled"  && <ScheduledTab />}
        </motion.div>
      </AnimatePresence>
    </BlurFade>
  );
}
