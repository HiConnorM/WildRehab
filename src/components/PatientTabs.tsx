"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Activity, Camera, MessageCircle, Truck, Scale,
  Pill, Utensils, CheckSquare, FileText, GitBranch,
  Clock, User, AlertTriangle,
} from "lucide-react";
import { AiBadge, Badge, Card, SectionHeader, StatusBadge } from "@/components/ui";
import { MotionCard } from "@/components/motion";
import { cn } from "@/lib/utils";
import type { CareTask, Patient, TimelineEvent } from "@/lib/data";

const TABS = ["Overview", "Timeline", "Tasks", "Medication", "Feeding", "Weights", "Photos"] as const;
type Tab = (typeof TABS)[number];

// ─── Event icon map ────────────────────────────────────────
const eventIcons: Record<TimelineEvent["kind"], typeof Activity> = {
  intake:    Activity,
  photo:     Camera,
  message:   MessageCircle,
  transport: Truck,
  weight:    Scale,
  medication:Pill,
  feeding:   Utensils,
  task:      CheckSquare,
  note:      FileText,
  status:    GitBranch,
};

const eventColors: Record<TimelineEvent["kind"], string> = {
  intake:    "bg-sage-light text-forest",
  photo:     "bg-[#EAF1F8] text-[#3B6FA0]",
  message:   "bg-amber-light text-amber",
  transport: "bg-amber-light text-[#8a6420]",
  weight:    "bg-sage-light text-moss",
  medication:"bg-rust-light text-rust",
  feeding:   "bg-[#EBF2E7] text-[#3E6B2C]",
  task:      "bg-sage-light text-forest",
  note:      "bg-sand/60 text-ink-soft",
  status:    "bg-forest text-white",
};

function Timeline({ events }: { events: TimelineEvent[] }) {
  return (
    <div className="relative pl-9">
      {/* Vertical line */}
      <div className="absolute left-3.5 top-0 bottom-0 w-px bg-sand" />

      {events.map((e, i) => {
        const Icon = eventIcons[e.kind];
        const color = eventColors[e.kind];
        const isLast = i === events.length - 1;
        return (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -4 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.04, duration: 0.25 }}
            className={cn("relative pb-5", isLast && "pb-0")}
          >
            <div className={cn("absolute -left-[23px] flex size-7 items-center justify-center rounded-full", color)}>
              <Icon size={13} strokeWidth={1.75} />
            </div>
            <p className="text-[11px] font-semibold tracking-wide text-ink-soft">{e.time}</p>
            <p className="mt-0.5 font-medium text-charcoal">{e.label}</p>
            {e.detail && <p className="text-sm text-ink-soft">{e.detail}</p>}
          </motion.div>
        );
      })}
    </div>
  );
}

function WeightChart({ patient }: { patient: Patient }) {
  const w = patient.weights;
  if (w.length < 2) {
    return (
      <div className="flex items-center gap-2 text-sm text-ink-soft">
        <Scale size={14} className="text-moss" />
        One weight recorded: <span className="font-semibold text-forest">{w[0]?.grams} g</span> on {w[0]?.date}. Chart appears after next weigh-in.
      </div>
    );
  }
  const minG = Math.min(...w.map((x) => x.grams));
  const maxG = Math.max(...w.map((x) => x.grams));
  const span = maxG - minG || 1;
  const pts = w
    .map((x, i) => {
      const px = 16 + (i / (w.length - 1)) * 260;
      const py = 68 - ((x.grams - minG) / span) * 48;
      return `${px},${py}`;
    })
    .join(" ");

  return (
    <div>
      <svg viewBox="0 0 295 90" className="w-full max-w-sm">
        {/* Grid */}
        {[0, 1, 2, 3].map((n) => (
          <line key={n} x1="10" y1={20 + n * 18} x2="280" y2={20 + n * 18}
            stroke="#E3DDD4" strokeWidth="1" strokeDasharray="3,3" />
        ))}
        {/* Line */}
        <polyline points={pts} fill="none" stroke="#6F8F72" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        {/* Area fill */}
        <polyline
          points={`16,68 ${pts} ${16 + (w.length - 1) * (260 / (w.length - 1))},68`}
          fill="url(#weight-grad)" stroke="none" opacity="0.2"
        />
        <defs>
          <linearGradient id="weight-grad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#6F8F72" />
            <stop offset="100%" stopColor="#6F8F72" stopOpacity="0" />
          </linearGradient>
        </defs>
        {w.map((x, i) => {
          const px = 16 + (i / (w.length - 1)) * 260;
          const py = 68 - ((x.grams - minG) / span) * 48;
          return (
            <g key={i}>
              <circle cx={px} cy={py} r="4.5" fill="white" stroke="#1F3A2E" strokeWidth="2" />
              <text x={px} y={py - 10} textAnchor="middle" fontSize="10" fill="#6A6A65" fontWeight="500">
                {x.grams}g
              </text>
              <text x={px} y={85} textAnchor="middle" fontSize="9" fill="#A7BFA3">{x.date}</text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

const taskStatusColors: Record<string, string> = {
  overdue:  "bg-rust",
  due:      "bg-amber",
  upcoming: "bg-sand",
  done:     "bg-moss",
};

export default function PatientTabs({
  patient,
  tasks,
}: {
  patient: Patient;
  tasks: CareTask[];
}) {
  const [tab, setTab] = useState<Tab>("Overview");
  const isSquirrel = patient.id === "p-0042";

  return (
    <div>
      {/* Animated tab bar */}
      <div className="mb-5 flex gap-0 border-b border-sand/70">
        {TABS.map((t) => (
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
              <motion.div
                layoutId="patient-tab-line"
                className="absolute inset-x-0 bottom-0 h-0.5 bg-forest"
                transition={{ type: "spring", stiffness: 420, damping: 38 }}
              />
            )}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={tab}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.2 }}
        >
          {/* ─── Overview ─────────────────────────────────── */}
          {tab === "Overview" && (
            <div className="grid gap-6 lg:grid-cols-2">
              <div>
                <SectionHeader>Today&apos;s tasks</SectionHeader>
                <Card>
                  {tasks.length > 0 ? tasks.map((t) => (
                    <div key={t.id} className="flex items-center gap-3 border-b border-sand/50 px-4 py-3 last:border-0">
                      <div className={cn("size-2.5 shrink-0 rounded-full", taskStatusColors[t.status])} />
                      <div className="min-w-0 flex-1">
                        <p className={cn("text-sm font-medium", t.status === "done" && "text-ink-soft line-through")}>
                          {t.type}: {t.title}
                        </p>
                        <p className="text-xs text-ink-soft">{t.dueAt} · {t.assignee}</p>
                      </div>
                    </div>
                  )) : (
                    <p className="px-4 py-8 text-center text-sm text-ink-soft">No tasks scheduled.</p>
                  )}
                </Card>
              </div>
              <div className="space-y-6">
                <div>
                  <SectionHeader>Weight trend</SectionHeader>
                  <Card className="p-4"><WeightChart patient={patient} /></Card>
                </div>
                <div>
                  <SectionHeader>Recent activity</SectionHeader>
                  <Card className="p-4"><Timeline events={patient.timeline.slice(-4)} /></Card>
                </div>
              </div>
            </div>
          )}

          {/* ─── Timeline ─────────────────────────────────── */}
          {tab === "Timeline" && (
            <Card className="p-5"><Timeline events={patient.timeline} /></Card>
          )}

          {/* ─── Tasks ────────────────────────────────────── */}
          {tab === "Tasks" && (
            <Card>
              {tasks.map((t) => (
                <div key={t.id} className="flex items-center gap-3 border-b border-sand/50 px-4 py-3.5 last:border-0">
                  <div className={cn("size-2.5 shrink-0 rounded-full", taskStatusColors[t.status])} />
                  <div className="min-w-0 flex-1">
                    <p className={cn("font-medium", t.status === "done" && "text-ink-soft line-through")}>
                      {t.type}: {t.title}
                    </p>
                    {t.instructions && <p className="text-sm text-ink-soft">{t.instructions}</p>}
                  </div>
                  <div className="text-right text-sm">
                    <p className="font-semibold text-forest">{t.dueAt}</p>
                    <p className="text-xs text-ink-soft">{t.assignee}</p>
                  </div>
                </div>
              ))}
            </Card>
          )}

          {/* ─── Medication ───────────────────────────────── */}
          {tab === "Medication" && (
            <div className="space-y-4">
              {isSquirrel ? (
                <>
                  <MotionCard className="p-4">
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <p className="font-semibold text-charcoal">Clavamox (amoxicillin/clavulanate)</p>
                        <p className="text-sm text-ink-soft">6.25 mg PO · twice daily · 7 days · Jun 10–16</p>
                      </div>
                      <StatusBadge label="In Care" />
                    </div>
                    <div className="mt-3 flex items-start gap-2 rounded-lg bg-amber-light border border-amber/20 px-3 py-2.5 text-sm text-[#8a6420]">
                      <AlertTriangle size={14} className="mt-0.5 shrink-0" />
                      Cat bite protocol — do not skip doses. Monitor for soft stool.
                    </div>
                    <div className="mt-2 flex items-center gap-1.5 text-xs text-ink-soft">
                      <User size={11} />
                      Prescribed by Dr. Boudreaux · order history retained (1 revision)
                    </div>
                  </MotionCard>
                  <div>
                    <SectionHeader>Administration log</SectionHeader>
                    <Card>
                      <div className="flex items-center justify-between border-b border-sand/50 px-4 py-3 text-sm">
                        <div>
                          <span className="font-medium text-charcoal">Dose 1 of 14</span>
                          <span className="text-ink-soft"> — 6.25 mg given with feeding</span>
                        </div>
                        <span className="text-xs text-ink-soft flex items-center gap-1"><Clock size={11} /> 11:58 AM · T. Vu</span>
                      </div>
                      <div className="flex items-center justify-between px-4 py-3 text-sm text-ink-soft">
                        <span>Dose 2 of 14 — due with 6:00 PM feeding</span>
                        <span className="text-xs">Evening shift</span>
                      </div>
                    </Card>
                  </div>
                </>
              ) : (
                <Card className="p-10 text-center text-sm text-ink-soft">Medication orders appear here.</Card>
              )}
            </div>
          )}

          {/* ─── Feeding ──────────────────────────────────── */}
          {tab === "Feeding" && (
            <div className="space-y-4">
              {isSquirrel ? (
                <>
                  <MotionCard className="p-4">
                    <p className="font-semibold text-charcoal">Fox Valley 20/50 formula</p>
                    <p className="text-sm text-ink-soft">4 mL by syringe · every 4 hours · stimulate after feeding · log mL consumed</p>
                  </MotionCard>
                  <div>
                    <SectionHeader>Feeding log</SectionHeader>
                    <Card>
                      <div className="grid grid-cols-4 gap-2 border-b border-sand/50 px-4 py-2 text-[11px] font-semibold tracking-widest text-ink-soft uppercase">
                        <span>Time</span><span>Offered / taken</span><span>Behavior</span><span>By</span>
                      </div>
                      <div className="grid grid-cols-4 gap-2 border-b border-sand/50 px-4 py-3 text-sm">
                        <span className="font-medium">12:00 PM</span>
                        <span>4 mL / 3.5 mL</span>
                        <span className="text-moss font-medium">Good reflex</span>
                        <span className="text-ink-soft">T. Vu</span>
                      </div>
                      <div className="grid grid-cols-4 gap-2 px-4 py-3 text-sm text-ink-soft">
                        <span>2:00 PM</span>
                        <span className="col-span-2 text-amber font-medium">Due now</span>
                        <span>T. Vu</span>
                      </div>
                    </Card>
                  </div>
                </>
              ) : (
                <Card className="p-10 text-center text-sm text-ink-soft">Feeding plans and logs appear here.</Card>
              )}
            </div>
          )}

          {/* ─── Weights ──────────────────────────────────── */}
          {tab === "Weights" && (
            <Card className="p-5">
              <WeightChart patient={patient} />
              <div className="mt-4 divide-y divide-sand/50 border-t border-sand/50">
                {[...patient.weights].reverse().map((w, i) => (
                  <div key={i} className="flex items-center justify-between py-2.5 text-sm">
                    <span className="font-semibold text-charcoal">{w.grams} g</span>
                    <span className="text-ink-soft">{w.date} · {w.by}</span>
                  </div>
                ))}
              </div>
            </Card>
          )}

          {/* ─── Photos ───────────────────────────────────── */}
          {tab === "Photos" && (
            <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-4 lg:grid-cols-5">
              {Array.from({ length: 5 }).map((_, i) => (
                <motion.div
                  key={i}
                  whileHover={{ scale: 1.03 }}
                  transition={{ duration: 0.15 }}
                  className="flex aspect-square items-center justify-center rounded-xl bg-sage-light border border-sand/50"
                >
                  <Camera size={22} className="text-moss/40" />
                </motion.div>
              ))}
              <button className="flex aspect-square items-center justify-center rounded-xl border-2 border-dashed border-sand text-xs text-ink-soft hover:border-moss hover:text-moss transition-colors">
                + Upload
              </button>
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
