"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { TrendingUp, BarChart3, MapPin, Users, Inbox, Calendar } from "lucide-react";
import { Card, PageHeader, SectionHeader, StatCard } from "@/components/ui";
import { BlurFade, NumberTicker } from "@/components/motion";
import { SpeciesIcon } from "@/components/SpeciesIcon";
import { analytics, segments } from "@/lib/data";
import { cn } from "@/lib/utils";

// ─── SVG charts ──────────────────────────────────────────────────────────────

function AdmissionsChart() {
  const data = analytics.admissionsOverTime;
  const max  = Math.max(...data.map((d) => d.count));
  const W = 360, H = 100, padL = 14, padR = 14, padT = 8, padB = 20;
  const iw = W - padL - padR;
  const ih = H - padT - padB;

  const pts = data.map((d, i) => ({
    x: padL + (i / (data.length - 1)) * iw,
    y: padT + ih - (d.count / max) * ih,
    ...d,
  }));
  const polyline = pts.map((p) => `${p.x},${p.y}`).join(" ");
  const area = `${pts[0].x},${padT + ih} ${polyline} ${pts[pts.length - 1].x},${padT + ih}`;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full">
      <defs>
        <linearGradient id="adm-grad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#6F8F72" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#6F8F72" stopOpacity="0" />
        </linearGradient>
      </defs>
      {[0.25, 0.5, 0.75, 1].map((f) => (
        <line key={f} x1={padL} y1={padT + ih * (1 - f)} x2={W - padR} y2={padT + ih * (1 - f)}
          stroke="#E3DDD4" strokeWidth="1" strokeDasharray="3,3" />
      ))}
      <polygon points={area} fill="url(#adm-grad)" />
      <polyline points={polyline} fill="none" stroke="#6F8F72" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      {pts.map((p) => (
        <g key={p.month}>
          <circle cx={p.x} cy={p.y} r="3.5" fill="white" stroke="#1F3A2E" strokeWidth="1.8" />
          <text x={p.x} y={H - 2} textAnchor="middle" fontSize="9" fill="#A7BFA3">{p.month}</text>
        </g>
      ))}
    </svg>
  );
}

function OutcomesChart() {
  const { outcomes } = analytics;
  const items = [
    { label: "Released",    value: outcomes.released,    color: "#6F8F72" },
    { label: "In Care",     value: outcomes.pending,     color: "#C9903A" },
    { label: "Transferred", value: outcomes.transferred, color: "#3B6FA0" },
    { label: "Died",        value: outcomes.died,        color: "#B75D4A" },
    { label: "Euthanized",  value: outcomes.euthanized,  color: "#8a6420" },
    { label: "DOA",         value: outcomes.doa,         color: "#6A6A65" },
  ];
  const total = items.reduce((s, x) => s + x.value, 0);
  return (
    <div className="space-y-2.5 pt-1">
      {items.map((item, i) => (
        <div key={item.label} className="flex items-center gap-3">
          <span className="w-20 shrink-0 text-xs text-charcoal">{item.label}</span>
          <div className="h-2 flex-1 overflow-hidden rounded-full bg-sand/40">
            <motion.div
              className="h-full rounded-full"
              style={{ backgroundColor: item.color }}
              initial={{ width: 0 }}
              animate={{ width: `${(item.value / total) * 100}%` }}
              transition={{ delay: i * 0.07, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            />
          </div>
          <span className="w-6 text-right text-xs font-semibold tabular-nums" style={{ color: item.color }}>
            {item.value}
          </span>
        </div>
      ))}
    </div>
  );
}

function LocationsChart() {
  const locs = analytics.topFoundLocations;
  const max  = Math.max(...locs.map((l) => l.count));
  return (
    <div className="space-y-2.5 pt-1">
      {locs.map((l, i) => (
        <div key={l.city} className="flex items-center gap-3">
          <span className="w-36 shrink-0 truncate text-xs text-charcoal">{l.city}</span>
          <div className="h-2 flex-1 overflow-hidden rounded-full bg-sand/40">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-[#3B6FA0] to-[#3B6FA0]/60"
              initial={{ width: 0 }}
              animate={{ width: `${(l.count / max) * 100}%` }}
              transition={{ delay: i * 0.05, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            />
          </div>
          <span className="w-5 text-right text-xs font-semibold text-[#3B6FA0] tabular-nums">{l.count}</span>
        </div>
      ))}
    </div>
  );
}

function RoomCapacityChart() {
  return (
    <div className="space-y-2.5 pt-1">
      {analytics.careLoadByRoom.map((room, i) => {
        const pct = room.capacity > 0 ? (room.occupied / room.capacity) * 100 : 0;
        const color = pct >= 90 ? "#B75D4A" : pct >= 60 ? "#C9903A" : "#6F8F72";
        return (
          <div key={room.room} className="flex items-center gap-3">
            <span className="w-28 shrink-0 truncate text-xs text-charcoal">{room.room}</span>
            <div className="h-2 flex-1 overflow-hidden rounded-full bg-sand/40">
              <motion.div
                className="h-full rounded-full"
                style={{ backgroundColor: color }}
                initial={{ width: 0 }}
                animate={{ width: `${pct}%` }}
                transition={{ delay: i * 0.05, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              />
            </div>
            <span className="w-14 text-right text-xs text-ink-soft tabular-nums">{room.occupied}/{room.capacity}</span>
          </div>
        );
      })}
    </div>
  );
}

// ─── Tab panels ───────────────────────────────────────────────────────────────

const TABS = ["Patients", "Outcomes", "Species", "Locations", "Rescue Inbox", "Volunteers"] as const;
type AnalyticsTab = (typeof TABS)[number];

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function AnalyticsPage() {
  const [activeTab, setActiveTab]     = useState<AnalyticsTab>("Patients");
  const [activeSeg, setActiveSeg]     = useState("All Patients");

  const segOptions = ["All Patients", ...segments.map((s) => s.name)];

  return (
    <BlurFade>
      <PageHeader
        title="Analytics"
        subtitle={`${analytics.dateRange} · data refreshes nightly`}
      />

      {/* Segment + date bar */}
      <div className="mb-5 flex flex-wrap items-center gap-2">
        <div className="flex flex-wrap gap-1.5">
          {segOptions.map((s) => (
            <button
              key={s}
              onClick={() => setActiveSeg(s)}
              className={cn(
                "rounded-full px-3 py-1.5 text-xs font-medium transition-all",
                activeSeg === s
                  ? "bg-forest text-white shadow-sm"
                  : "border border-sand/70 bg-white text-ink-soft hover:bg-sage-light hover:text-forest"
              )}
            >
              {s}
            </button>
          ))}
        </div>
        <div className="ml-auto flex items-center gap-1.5 rounded-full border border-sand/70 bg-white px-3 py-1.5 text-xs text-ink-soft shadow-sm">
          <Calendar size={11} className="text-moss" />
          {analytics.dateRange}
        </div>
      </div>

      {/* KPI row */}
      <div className="mb-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
        <StatCard label="Total admitted"   value={analytics.totalAdmitted} icon={TrendingUp} />
        <StatCard label="In care now"      value={analytics.inCare}         tone="warn" icon={TrendingUp} />
        <StatCard label="Release rate"     value={analytics.releaseRate} hint="% released" tone="good" icon={TrendingUp} />
        <StatCard label="Median days"      value={analytics.medianDaysInCare} hint="in care" icon={TrendingUp} />
      </div>

      {/* Survival quick-stats */}
      <div className="mb-6 grid grid-cols-2 gap-3">
        <Card className="p-4 flex items-center gap-4">
          <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#EBF2E7]">
            <TrendingUp size={18} className="text-[#3E6B2C]" />
          </div>
          <div>
            <p className="text-xs font-semibold tracking-widest text-ink-soft uppercase">Survival — first 24h</p>
            <p className="text-2xl font-bold text-forest">{analytics.survivalRates.first24h}%</p>
          </div>
        </Card>
        <Card className="p-4 flex items-center gap-4">
          <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#EBF2E7]">
            <TrendingUp size={18} className="text-[#3E6B2C]" />
          </div>
          <div>
            <p className="text-xs font-semibold tracking-widest text-ink-soft uppercase">Survival — after 24h</p>
            <p className="text-2xl font-bold text-forest">{analytics.survivalRates.after24h}%</p>
          </div>
        </Card>
      </div>

      {/* Tabs */}
      <div className="mb-5 border-b border-sand/70">
        <div className="flex flex-wrap gap-0">
          {TABS.map((t) => (
            <button key={t} onClick={() => setActiveTab(t)}
              className={cn("relative px-4 py-2.5 text-sm font-medium transition-colors whitespace-nowrap",
                activeTab === t ? "text-forest" : "text-ink-soft hover:text-charcoal")}>
              {t}
              {activeTab === t && (
                <motion.div layoutId="analytics-tab" className="absolute inset-x-0 bottom-0 h-0.5 bg-forest"
                  transition={{ type: "spring", stiffness: 420, damping: 38 }} />
              )}
            </button>
          ))}
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div key={activeTab} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -4 }} transition={{ duration: 0.18 }}>

          {/* Patients tab */}
          {activeTab === "Patients" && (
            <div className="grid gap-5 lg:grid-cols-2">
              <div>
                <SectionHeader>Admissions over time</SectionHeader>
                <Card className="p-4"><AdmissionsChart /></Card>
              </div>
              <div>
                <SectionHeader>Care load by room</SectionHeader>
                <Card className="p-4"><RoomCapacityChart /></Card>
              </div>
            </div>
          )}

          {/* Outcomes tab */}
          {activeTab === "Outcomes" && (
            <div className="grid gap-5 lg:grid-cols-2">
              <div>
                <SectionHeader>Outcomes breakdown</SectionHeader>
                <Card className="p-4"><OutcomesChart /></Card>
              </div>
              <div>
                <SectionHeader>Survival rate table</SectionHeader>
                <Card>
                  <div className="grid grid-cols-4 gap-2 border-b border-sand/50 px-4 py-2 text-[10px] font-semibold tracking-widest text-ink-soft uppercase">
                    <span>Species</span><span>Admitted</span><span>First 24h</span><span>After 24h</span>
                  </div>
                  {[
                    ["E. Gray Squirrel", 34, "91%", "96%"],
                    ["VA Opossum",       27, "87%", "93%"],
                    ["Songbirds",        22, "79%", "88%"],
                    ["Raptors",          14, "93%", "97%"],
                    ["Turtles",          11, "95%", "98%"],
                    ["Waterbirds",        9, "83%", "90%"],
                  ].map(([sp, n, f, a]) => (
                    <div key={String(sp)} className="grid grid-cols-4 gap-2 border-b border-sand/50 px-4 py-3 text-sm last:border-0">
                      <span className="font-medium text-charcoal truncate">{sp}</span>
                      <span className="text-ink-soft">{n}</span>
                      <span className="font-semibold text-moss">{f}</span>
                      <span className="font-semibold text-forest">{a}</span>
                    </div>
                  ))}
                </Card>
              </div>
            </div>
          )}

          {/* Species tab */}
          {activeTab === "Species" && (
            <div>
              <SectionHeader>Species admitted (YTD)</SectionHeader>
              <Card className="p-4 space-y-3">
                {analytics.speciesAdmitted.map((s, i) => {
                  const max = analytics.speciesAdmitted[0].count;
                  return (
                    <div key={s.species} className="flex items-center gap-3">
                      <SpeciesIcon species={s.species} size="sm" />
                      <span className="w-40 shrink-0 truncate text-sm text-charcoal">{s.species}</span>
                      <div className="h-2 flex-1 overflow-hidden rounded-full bg-sand/40">
                        <motion.div
                          className="h-full rounded-full bg-gradient-to-r from-forest to-moss"
                          initial={{ width: 0 }}
                          animate={{ width: `${(s.count / max) * 100}%` }}
                          transition={{ delay: i * 0.06, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                        />
                      </div>
                      <span className="w-6 text-right text-sm font-semibold text-forest tabular-nums">{s.count}</span>
                    </div>
                  );
                })}
              </Card>
            </div>
          )}

          {/* Locations tab */}
          {activeTab === "Locations" && (
            <div className="grid gap-5 lg:grid-cols-2">
              <div>
                <SectionHeader>Top found locations</SectionHeader>
                <Card className="p-4"><LocationsChart /></Card>
              </div>
              <div>
                <SectionHeader>Map view</SectionHeader>
                <Card className="flex h-52 items-center justify-center bg-sage-light relative overflow-hidden">
                  <svg className="absolute inset-0 h-full w-full opacity-10" viewBox="0 0 400 200">
                    {Array.from({ length: 8 }).map((_, i) =>
                      <line key={`h${i}`} x1="0" y1={i * 28} x2="400" y2={i * 28} stroke="#1F3A2E" strokeWidth="1" />
                    )}
                    {Array.from({ length: 16 }).map((_, i) =>
                      <line key={`v${i}`} x1={i * 26} y1="0" x2={i * 26} y2="200" stroke="#1F3A2E" strokeWidth="1" />
                    )}
                  </svg>
                  <div className="relative flex flex-col items-center gap-1">
                    <MapPin size={28} className="text-forest" />
                    <span className="rounded-full bg-forest/90 px-3 py-1 text-xs font-semibold text-white shadow">
                      Southeastern Louisiana
                    </span>
                  </div>
                </Card>
              </div>
            </div>
          )}

          {/* Rescue Inbox tab */}
          {activeTab === "Rescue Inbox" && (
            <div className="grid gap-5 lg:grid-cols-2">
              <div>
                <SectionHeader>Inbox volume by month</SectionHeader>
                <Card className="p-4">
                  <div className="flex items-end gap-2 h-28">
                    {analytics.inboxVolumeByMonth.map((m, i) => {
                      const max = Math.max(...analytics.inboxVolumeByMonth.map((x) => x.count));
                      return (
                        <div key={m.month} className="flex flex-1 flex-col items-center gap-1">
                          <motion.div
                            className="w-full rounded-t-md bg-gradient-to-t from-[#3B6FA0]/60 to-[#3B6FA0]"
                            initial={{ height: 0 }}
                            animate={{ height: `${(m.count / max) * 80}%` }}
                            transition={{ delay: i * 0.06, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                          />
                          <span className="text-[9px] text-ink-soft">{m.month}</span>
                        </div>
                      );
                    })}
                  </div>
                </Card>
              </div>
              <div>
                <SectionHeader>Status summary</SectionHeader>
                <Card>
                  {[
                    { label: "New / Needs review", count: 4, color: "text-rust" },
                    { label: "Transport needed",   count: 2, color: "text-amber" },
                    { label: "Incoming",           count: 1, color: "text-[#3B6FA0]" },
                    { label: "Admitted this year", count: 93, color: "text-moss" },
                    { label: "Resolved / Closed",  count: 26, color: "text-ink-soft" },
                  ].map((s) => (
                    <div key={s.label} className="flex items-center justify-between border-b border-sand/50 px-4 py-3 last:border-0">
                      <span className="text-sm text-charcoal">{s.label}</span>
                      <span className={cn("font-semibold", s.color)}>{s.count}</span>
                    </div>
                  ))}
                </Card>
              </div>
            </div>
          )}

          {/* Volunteers tab */}
          {activeTab === "Volunteers" && (
            <div className="grid gap-5 lg:grid-cols-2">
              <div>
                <SectionHeader>Volunteer hours by month</SectionHeader>
                <Card className="p-4">
                  <div className="flex items-end gap-2 h-28">
                    {analytics.volunteerHoursByMonth.map((m, i) => {
                      const max = Math.max(...analytics.volunteerHoursByMonth.map((x) => x.hours));
                      return (
                        <div key={m.month} className="flex flex-1 flex-col items-center gap-1">
                          <span className="text-[8px] text-ink-soft">{m.hours}h</span>
                          <motion.div
                            className="w-full rounded-t-md bg-gradient-to-t from-moss/60 to-moss"
                            initial={{ height: 0 }}
                            animate={{ height: `${(m.hours / max) * 70}%` }}
                            transition={{ delay: i * 0.06, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                          />
                          <span className="text-[9px] text-ink-soft">{m.month}</span>
                        </div>
                      );
                    })}
                  </div>
                </Card>
              </div>
              <div>
                <SectionHeader>Top volunteers (YTD)</SectionHeader>
                <Card>
                  {[
                    { name: "Thuy Vu",        hours: 210, transports: 0  },
                    { name: "Jess Comeaux",   hours: 94,  transports: 31 },
                    { name: "Rita Duplantis", hours: 67,  transports: 19 },
                    { name: "Connor Morgan",  hours: 48,  transports: 0  },
                  ].map((v) => (
                    <div key={v.name} className="flex items-center gap-4 border-b border-sand/50 px-4 py-3.5 last:border-0">
                      <div className="flex size-8 shrink-0 items-center justify-center rounded-full bg-sage-light text-xs font-bold text-moss">
                        {v.name[0]}
                      </div>
                      <span className="flex-1 text-sm font-medium text-charcoal">{v.name}</span>
                      <span className="text-sm font-semibold text-forest">{v.hours}h</span>
                      {v.transports > 0 && (
                        <span className="text-xs text-ink-soft">{v.transports} transports</span>
                      )}
                    </div>
                  ))}
                </Card>
              </div>
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </BlurFade>
  );
}
