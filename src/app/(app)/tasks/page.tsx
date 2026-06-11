"use client";

import Link from "next/link";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Pill, Utensils, Scale, Stethoscope, Brush, Droplet, Bird, Check, AlertTriangle } from "lucide-react";
import { Card, PageHeader } from "@/components/ui";
import { BlurFade, AnimatedCheckmark, StaggerItem, StaggerList } from "@/components/motion";
import { careTasks, type CareTask } from "@/lib/data";
import { cn } from "@/lib/utils";

const views = ["Due now", "Overdue", "Upcoming", "Completed today", "All"] as const;
type View = (typeof views)[number];

const typeIcons: Record<CareTask["type"], typeof Pill> = {
  "Feeding":           Utensils,
  "Medication":        Pill,
  "Weight Check":      Scale,
  "Exam":              Stethoscope,
  "Cleaning":          Brush,
  "Hydration":         Droplet,
  "Release Assessment":Bird,
};

const typeColors: Record<CareTask["type"], string> = {
  "Feeding":            "bg-[#EBF2E7] text-[#3E6B2C]",
  "Medication":         "bg-rust-light text-rust",
  "Weight Check":       "bg-sage-light text-moss",
  "Exam":               "bg-[#EAF1F8] text-[#3B6FA0]",
  "Cleaning":           "bg-sand/60 text-ink-soft",
  "Hydration":          "bg-[#E0EDF0] text-[#29697A]",
  "Release Assessment": "bg-amber-light text-amber",
};

export default function Tasks() {
  const [view, setView] = useState<View>("Due now");
  const [done, setDone] = useState<Set<string>>(new Set());

  const effectiveStatus = (t: CareTask) => (done.has(t.id) ? "done" : t.status);

  const visible = careTasks.filter((t) => {
    const s = effectiveStatus(t);
    switch (view) {
      case "Due now":        return s === "due" || s === "overdue";
      case "Overdue":        return s === "overdue";
      case "Upcoming":       return s === "upcoming";
      case "Completed today":return s === "done";
      case "All":            return true;
    }
  });

  const counts = {
    due:     careTasks.filter((t) => !done.has(t.id) && (t.status === "due" || t.status === "overdue")).length,
    overdue: careTasks.filter((t) => !done.has(t.id) && t.status === "overdue").length,
    done:    careTasks.filter((t) => done.has(t.id) || t.status === "done").length,
  };

  function toggle(id: string) {
    setDone((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  }

  return (
    <BlurFade>
      <PageHeader
        title="Care Tasks"
        subtitle={`${counts.due} due now · ${counts.overdue} overdue · ${counts.done} completed today`}
      />

      <div className="mb-5 flex flex-wrap gap-2">
        {views.map((v) => (
          <button
            key={v}
            onClick={() => setView(v)}
            className={cn(
              "rounded-full px-3.5 py-1.5 text-sm font-medium transition-all duration-150",
              view === v
                ? "bg-forest text-white shadow-sm"
                : "border border-sand/80 bg-white text-ink-soft hover:bg-sage-light hover:text-forest"
            )}
          >
            {v}
          </button>
        ))}
      </div>

      <Card>
        <StaggerList>
          <AnimatePresence>
            {visible.map((t) => {
              const s = effectiveStatus(t);
              const isDone = s === "done";
              const isOverdue = s === "overdue";
              const Icon = typeIcons[t.type];
              const iconColor = typeColors[t.type];

              return (
                <StaggerItem key={t.id}>
                  <motion.div
                    layout
                    exit={{ opacity: 0, height: 0, paddingTop: 0, paddingBottom: 0 }}
                    transition={{ duration: 0.2 }}
                    className={cn(
                      "flex items-center gap-3.5 border-b border-sand/50 px-4 py-3.5 last:border-0 transition-colors",
                      isDone && "bg-cream/50"
                    )}
                  >
                    {/* UIverse animated checkbox */}
                    <button
                      onClick={() => toggle(t.id)}
                      className={cn(
                        "relative flex size-5 shrink-0 items-center justify-center rounded-md border-2 transition-all duration-200",
                        isDone
                          ? "border-moss bg-moss shadow-[0_0_8px_rgba(111,143,114,0.4)]"
                          : "border-sand/80 bg-white hover:border-moss/60"
                      )}
                    >
                      <AnimatedCheckmark visible={isDone} />
                    </button>

                    {/* Type icon */}
                    <div className={cn("flex size-8 shrink-0 items-center justify-center rounded-lg", iconColor)}>
                      <Icon size={14} strokeWidth={1.75} />
                    </div>

                    {/* Content */}
                    <div className="min-w-0 flex-1">
                      <p className={cn("font-medium text-charcoal", isDone && "text-ink-soft line-through")}>
                        {t.type}: {t.title}
                      </p>
                      <Link href={`/patients/${t.patientId}`} className="text-sm text-ink-soft hover:text-moss transition-colors">
                        {t.patientLabel}
                      </Link>
                      {t.instructions && !isDone && (
                        <p className="mt-0.5 text-xs text-ink-soft/80">{t.instructions}</p>
                      )}
                    </div>

                    {/* Time */}
                    <div className="shrink-0 text-right">
                      <p className={cn(
                        "inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-sm font-semibold",
                        isOverdue
                          ? "bg-rust-light text-rust"
                          : isDone
                            ? "text-ink-soft"
                            : "text-charcoal"
                      )}>
                        {isOverdue && <AlertTriangle size={11} />}
                        {t.dueAt}
                      </p>
                      <p className="mt-0.5 text-xs text-ink-soft">{t.assignee}</p>
                    </div>
                  </motion.div>
                </StaggerItem>
              );
            })}
          </AnimatePresence>

          {visible.length === 0 && (
            <div className="flex flex-col items-center gap-2 p-12 text-center">
              <div className="flex size-11 items-center justify-center rounded-full bg-sage-light">
                <Check size={18} className="text-moss" />
              </div>
              <p className="font-semibold text-forest">All clear</p>
              <p className="text-sm text-ink-soft">No tasks in this view.</p>
            </div>
          )}
        </StaggerList>
      </Card>
    </BlurFade>
  );
}
