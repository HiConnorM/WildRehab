"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Inbox, CheckSquare, Truck, Bell, ChevronRight, Check,
  Clock, MapPin, Navigation, AlertTriangle, X, Pill, Utensils, Scale,
} from "lucide-react";
import { SpeciesIcon } from "@/components/SpeciesIcon";
import { SlideUp } from "@/components/motion";
import { cn } from "@/lib/utils";

// ─── Types ────────────────────────────────────────────────────────────────────

type Screen = "tasks" | "transport" | "inbox";

interface MobileTask {
  id: string;
  type: "Feeding" | "Medication" | "Weight Check";
  label: string;
  patient: string;
  species: string;
  due: string;
  overdue?: boolean;
}

// ─── Mock data ────────────────────────────────────────────────────────────────

const TASKS: MobileTask[] = [
  { id: "t1", type: "Feeding",      label: "Fox Valley 20/50 formula — 4 mL",  patient: "P-0042 · Eastern Gray Squirrel", species: "squirrel", due: "Due now",  overdue: false },
  { id: "t2", type: "Medication",   label: "Clavamox 6.25 mg PO with feeding", patient: "P-0042 · Eastern Gray Squirrel", species: "squirrel", due: "Due now",  overdue: false },
  { id: "t3", type: "Weight Check", label: "Morning weigh-in — log grams",     patient: "P-0038 · Red-shouldered Hawk",  species: "hawk",     due: "8:00 AM", overdue: true  },
  { id: "t4", type: "Feeding",      label: "Mice × 2",                         patient: "P-0038 · Red-shouldered Hawk",  species: "hawk",     due: "9:00 AM", overdue: false },
];

const taskIcons: Record<MobileTask["type"], typeof Pill> = {
  "Feeding":     Utensils,
  "Medication":  Pill,
  "Weight Check":Scale,
};

const taskColors: Record<MobileTask["type"], string> = {
  "Feeding":     "bg-[#EBF2E7] text-[#3E6B2C]",
  "Medication":  "bg-rust-light text-rust",
  "Weight Check":"bg-sage-light text-moss",
};

// ─── Completion sheet ─────────────────────────────────────────────────────────

function CompletionSheet({
  task,
  onComplete,
  onClose,
}: {
  task: MobileTask;
  onComplete: () => void;
  onClose: () => void;
}) {
  const [note, setNote] = useState("");
  const [value, setValue] = useState("");
  const isWeight = task.type === "Weight Check";
  const isMed = task.type === "Medication";

  return (
    <SlideUp className="rounded-t-3xl bg-white px-5 pt-5 pb-10 shadow-2xl">
      <div className="mx-auto mb-4 h-1 w-10 rounded-full bg-sand" />
      <div className="mb-4 flex items-start justify-between">
        <div className="flex items-center gap-3">
          <SpeciesIcon species={task.species} size="sm" />
          <div>
            <p className="font-semibold text-forest">{task.type}</p>
            <p className="text-xs text-ink-soft">{task.patient.split("·")[0].trim()}</p>
          </div>
        </div>
        <button
          onClick={onClose}
          className="flex size-8 items-center justify-center rounded-full bg-sand/60 text-ink-soft hover:bg-sand transition-colors"
        >
          <X size={14} />
        </button>
      </div>

      <div className="mb-5 rounded-xl border border-sand/60 bg-cream/60 p-3 text-sm text-charcoal">
        {task.label}
      </div>

      {isWeight && (
        <div className="mb-4">
          <label className="mb-1.5 block text-xs font-semibold tracking-widest text-ink-soft uppercase">
            Weight (grams)
          </label>
          <input
            type="number"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            placeholder="e.g. 58"
            className="w-full rounded-xl border border-sand/80 bg-white px-4 py-3 text-lg font-semibold text-forest outline-none focus:border-moss focus:ring-2 focus:ring-moss/20 transition"
          />
        </div>
      )}

      {isMed && (
        <div className="mb-4 flex items-center gap-3 rounded-xl border border-amber/30 bg-amber-light px-3 py-2.5 text-sm text-[#8a6420]">
          <AlertTriangle size={14} className="shrink-0" />
          Dose 2 of 14 — confirm given with food
        </div>
      )}

      <div className="mb-5">
        <label className="mb-1.5 block text-xs font-semibold tracking-widest text-ink-soft uppercase">
          Note (optional)
        </label>
        <textarea
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="Behavior, amount taken, anything unusual..."
          rows={3}
          className="w-full resize-none rounded-xl border border-sand/80 bg-white px-4 py-3 text-sm text-charcoal outline-none focus:border-moss focus:ring-2 focus:ring-moss/20 transition"
        />
      </div>

      <button
        onClick={onComplete}
        className="w-full rounded-2xl bg-forest py-3.5 text-sm font-semibold text-white shadow-sm hover:bg-forest-deep transition-colors active:scale-[0.98]"
      >
        Mark complete
      </button>
    </SlideUp>
  );
}

// ─── Transport offer sheet ────────────────────────────────────────────────────

function TransportOfferSheet({ onAccept, onDecline }: { onAccept: () => void; onDecline: () => void }) {
  return (
    <SlideUp className="rounded-t-3xl bg-white px-5 pt-5 pb-10 shadow-2xl">
      <div className="mx-auto mb-4 h-1 w-10 rounded-full bg-sand" />
      <div className="mb-4 flex items-center gap-3">
        <div className="flex size-10 items-center justify-center rounded-xl bg-amber-light">
          <Truck size={18} className="text-amber" />
        </div>
        <div>
          <p className="font-semibold text-forest">Transport request</p>
          <p className="text-xs text-ink-soft">RQ-1041 · Baby squirrel</p>
        </div>
      </div>

      <div className="mb-5 space-y-2 rounded-xl border border-sand/60 bg-cream/60 p-3 text-sm">
        <div className="flex items-center gap-2">
          <span className="size-1.5 shrink-0 rounded-full bg-moss" />
          <span className="text-charcoal">Ponchatoula, LA — Sarah Bertrand</span>
        </div>
        <div className="ml-[2px] h-3 border-l border-dashed border-sand" />
        <div className="flex items-center gap-2">
          <span className="size-1.5 shrink-0 rounded-full bg-forest" />
          <span className="text-charcoal">Geaux Wild Rehab · Hammond, LA</span>
        </div>
      </div>

      <div className="mb-5 grid grid-cols-3 gap-2 text-center">
        {[
          { icon: MapPin,     label: "Distance", value: "6.4 mi" },
          { icon: Clock,      label: "Window",   value: "by 3:30 PM" },
          { icon: Navigation, label: "Route",    value: "I-55 N" },
        ].map(({ icon: Icon, label, value }) => (
          <div key={label} className="rounded-xl border border-sand/60 bg-cream/40 py-3">
            <Icon size={14} className="mx-auto mb-1 text-moss" />
            <p className="text-[10px] font-semibold tracking-widest text-ink-soft uppercase">{label}</p>
            <p className="text-sm font-semibold text-charcoal">{value}</p>
          </div>
        ))}
      </div>

      <div className="flex gap-3">
        <button
          onClick={onDecline}
          className="flex-1 rounded-2xl border border-sand/80 bg-white py-3 text-sm font-semibold text-ink-soft hover:bg-sand/30 transition-colors"
        >
          Decline
        </button>
        <button
          onClick={onAccept}
          className="flex-1 rounded-2xl bg-forest py-3 text-sm font-semibold text-white shadow-sm hover:bg-forest-deep transition-colors active:scale-[0.98]"
        >
          Accept
        </button>
      </div>
    </SlideUp>
  );
}

// ─── Screen: Tasks ────────────────────────────────────────────────────────────

function TasksScreen() {
  const [activeTask, setActiveTask] = useState<MobileTask | null>(null);
  const [done, setDone]             = useState<Set<string>>(new Set());
  const [toast, setToast]           = useState<string | null>(null);

  function complete() {
    if (!activeTask) return;
    setDone((prev) => new Set([...prev, activeTask.id]));
    const label = activeTask.type;
    setActiveTask(null);
    setToast(`${label} logged`);
    setTimeout(() => setToast(null), 2600);
  }

  const pending  = TASKS.filter((t) => !done.has(t.id));
  const finished = TASKS.filter((t) =>  done.has(t.id));

  return (
    <div className="relative flex-1 overflow-y-auto">
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="absolute left-4 right-4 top-4 z-20 flex items-center gap-2.5 rounded-2xl bg-forest px-4 py-3 text-sm font-medium text-white shadow-lg"
          >
            <Check size={15} />
            {toast}
          </motion.div>
        )}
      </AnimatePresence>

      <div className="p-4 pt-5">
        <p className="mb-1 text-xl font-bold tracking-tight text-forest">My tasks</p>
        <p className="mb-5 text-sm text-ink-soft">
          {pending.length} pending · {finished.length} done today
        </p>

        <AnimatePresence>
          {pending.map((t) => {
            const Icon = taskIcons[t.type];
            const color = taskColors[t.type];
            return (
              <motion.button
                key={t.id}
                layout
                exit={{ opacity: 0, height: 0, marginBottom: 0 }}
                onClick={() => setActiveTask(t)}
                className="mb-3 flex w-full items-center gap-3.5 rounded-2xl border border-sand/70 bg-white p-3.5 text-left shadow-sm active:bg-cream/80 transition-colors"
              >
                <div className={cn("flex size-9 shrink-0 items-center justify-center rounded-xl", color)}>
                  <Icon size={15} strokeWidth={1.75} />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate font-medium text-charcoal">{t.label}</p>
                  <p className="mt-0.5 truncate text-xs text-ink-soft">{t.patient.split("·")[1]?.trim()}</p>
                </div>
                <span className={cn(
                  "shrink-0 rounded-lg px-2 py-0.5 text-xs font-semibold",
                  t.overdue ? "bg-rust-light text-rust" : "bg-amber-light text-amber"
                )}>
                  {t.due}
                </span>
              </motion.button>
            );
          })}
        </AnimatePresence>

        {finished.length > 0 && (
          <div className="mt-1">
            <p className="mb-2 text-[10px] font-semibold tracking-widest text-ink-soft uppercase">Completed</p>
            {finished.map((t) => {
              const Icon = taskIcons[t.type];
              return (
                <div key={t.id} className="mb-2 flex items-center gap-3.5 rounded-2xl bg-cream/60 p-3.5 opacity-60">
                  <div className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-moss/20 text-moss">
                    <Icon size={15} strokeWidth={1.75} />
                  </div>
                  <p className="truncate text-sm text-ink-soft line-through">{t.label}</p>
                  <div className="ml-auto flex size-5 items-center justify-center rounded-md bg-moss shadow-[0_0_8px_rgba(111,143,114,0.4)]">
                    <Check size={11} className="text-white" />
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      <AnimatePresence>
        {activeTask && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveTask(null)}
              className="absolute inset-0 z-10 bg-charcoal/40"
            />
            <div className="absolute bottom-0 left-0 right-0 z-20">
              <CompletionSheet task={activeTask} onComplete={complete} onClose={() => setActiveTask(null)} />
            </div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}

// ─── Screen: Transport ────────────────────────────────────────────────────────

function TransportScreen() {
  const [showOffer, setShowOffer] = useState(true);
  const [accepted, setAccepted]   = useState(false);
  const [declined, setDeclined]   = useState(false);

  return (
    <div className="relative flex-1 overflow-y-auto p-4 pt-5">
      <p className="mb-1 text-xl font-bold tracking-tight text-forest">My transports</p>
      <p className="mb-5 text-sm text-ink-soft">Available runs near you</p>

      {/* Map stub */}
      <div className="mb-4 relative flex h-40 items-center justify-center overflow-hidden rounded-2xl border border-sand/50 bg-sage-light">
        <svg className="absolute inset-0 h-full w-full opacity-10" viewBox="0 0 360 160">
          {Array.from({ length: 8 }).map((_, i) =>
            <line key={`h${i}`} x1="0" y1={i * 22} x2="360" y2={i * 22} stroke="#1F3A2E" strokeWidth="1" />
          )}
          {Array.from({ length: 16 }).map((_, i) =>
            <line key={`v${i}`} x1={i * 24} y1="0" x2={i * 24} y2="160" stroke="#1F3A2E" strokeWidth="1" />
          )}
        </svg>
        <div className="relative flex flex-col items-center gap-1">
          <MapPin size={28} className="text-forest" />
          <span className="rounded-full bg-forest px-3 py-1 text-xs font-semibold text-white shadow">
            Ponchatoula → Hammond
          </span>
        </div>
      </div>

      {accepted ? (
        <div className="rounded-2xl border border-moss/30 bg-[#EBF2E7] p-4">
          <div className="mb-3 flex items-center gap-2">
            <div className="flex size-8 items-center justify-center rounded-xl bg-moss text-white">
              <Check size={14} />
            </div>
            <p className="font-semibold text-forest">Transport accepted</p>
          </div>
          <p className="text-sm text-charcoal">RQ-1041 · Baby squirrel</p>
          <p className="mt-1 text-xs text-ink-soft">Pickup: Sarah Bertrand · Ponchatoula, LA · by 3:30 PM</p>
          <p className="mt-3 text-xs font-medium text-forest">Directions and contact details will appear when the finder confirms.</p>
        </div>
      ) : declined ? (
        <div className="rounded-2xl border border-sand/60 bg-cream/60 p-4 text-center text-sm text-ink-soft">
          <Truck size={22} className="mx-auto mb-2 text-sand" />
          No active transport runs. Check back soon.
        </div>
      ) : (
        <div className="rounded-2xl border border-amber/30 bg-amber-light p-4 text-sm text-[#8a6420]">
          <p className="font-semibold">New transport request available</p>
          <p className="mt-0.5">Baby squirrel · 6.4 mi · by 3:30 PM</p>
          <button
            onClick={() => setShowOffer(true)}
            className="mt-3 flex items-center gap-1 text-xs font-semibold text-amber hover:underline"
          >
            View details <ChevronRight size={11} />
          </button>
        </div>
      )}

      <AnimatePresence>
        {showOffer && !accepted && !declined && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowOffer(false)}
              className="absolute inset-0 z-10 bg-charcoal/40"
            />
            <div className="absolute bottom-0 left-0 right-0 z-20">
              <TransportOfferSheet
                onAccept={() => { setAccepted(true); setShowOffer(false); }}
                onDecline={() => { setDeclined(true); setShowOffer(false); }}
              />
            </div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}

// ─── Screen: Inbox ────────────────────────────────────────────────────────────

function InboxScreen() {
  return (
    <div className="flex-1 overflow-y-auto p-4 pt-5">
      <p className="mb-1 text-xl font-bold tracking-tight text-forest">Inbox</p>
      <p className="mb-5 text-sm text-ink-soft">Rescue requests assigned to you</p>

      {[
        { ref: "RQ-1041", label: "Baby squirrel · cat attack",         sub: "Ponchatoula, LA · 8 min ago",       urgent: true,  species: "squirrel" },
        { ref: "RQ-1040", label: "Red-shouldered hawk · window strike", sub: "Hammond, LA · 26 min ago",         urgent: true,  species: "hawk" },
        { ref: "RQ-1038", label: "Orphaned pelican chick",              sub: "Lake Pontchartrain · 2 hr ago",    urgent: false, species: "pelican" },
      ].map((item) => (
        <div
          key={item.ref}
          className="mb-3 flex items-center gap-3.5 rounded-2xl border border-sand/70 bg-white p-3.5 shadow-sm"
        >
          <SpeciesIcon species={item.species} size="sm" />
          <div className="min-w-0 flex-1">
            <p className="truncate font-medium text-charcoal">{item.label}</p>
            <p className="text-xs text-ink-soft">{item.sub}</p>
          </div>
          {item.urgent && (
            <span className="shrink-0 rounded-lg bg-rust-light px-2 py-0.5 text-xs font-semibold text-rust">High</span>
          )}
          <ChevronRight size={14} className="shrink-0 text-sand" />
        </div>
      ))}
    </div>
  );
}

// ─── Phone frame wrapper ──────────────────────────────────────────────────────

const NAV = [
  { id: "tasks",     icon: CheckSquare, label: "Tasks" },
  { id: "transport", icon: Truck,       label: "Transport" },
  { id: "inbox",     icon: Inbox,       label: "Inbox" },
] as const;

export default function MobilePreview() {
  const [screen, setScreen] = useState<Screen>("tasks");

  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-10 bg-gradient-to-br from-[#E8EDE6] via-[#F0EDE8] to-[#DDE4D9] p-8 lg:flex-row">
      {/* Sidebar label */}
      <div className="max-w-xs text-center lg:text-left">
        <p className="mb-2 text-[10px] font-semibold tracking-widest text-ink-soft uppercase">WildRehab Volunteer App</p>
        <h2 className="text-2xl font-bold leading-tight text-forest">Field-first mobile experience</h2>
        <p className="mt-3 text-sm leading-relaxed text-ink-soft">
          Volunteers complete care tasks, accept transport runs, and monitor incoming rescues — all from their phone, with no training required.
        </p>
        <div className="mt-6 space-y-2">
          {NAV.map(({ id, icon: Icon, label }) => (
            <button
              key={id}
              onClick={() => setScreen(id as Screen)}
              className={cn(
                "flex w-full items-center gap-3 rounded-xl px-4 py-2.5 text-sm font-medium transition-all",
                screen === id
                  ? "bg-forest text-white shadow-sm"
                  : "border border-sand/60 bg-white text-ink-soft hover:bg-sage-light"
              )}
            >
              <Icon size={15} />
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Phone shell */}
      <div
        className="relative flex flex-col overflow-hidden rounded-[44px] border-[7px] border-charcoal bg-white shadow-[0_32px_80px_rgba(0,0,0,0.28)]"
        style={{ width: 375, height: 780 }}
      >
        {/* Status bar */}
        <div className="relative flex items-center justify-between bg-white px-7 pt-4 pb-2">
          <span className="text-[11px] font-semibold text-charcoal">9:41</span>
          <div className="absolute left-1/2 -translate-x-1/2 h-5 w-[110px] rounded-full bg-charcoal" />
          <div className="flex items-center gap-1">
            <Bell size={12} className="text-charcoal" />
            <div className="flex gap-0.5 items-end">
              {[3, 4, 5, 5, 5].map((h, i) => (
                <div key={i} className="w-[3px] rounded-sm bg-charcoal" style={{ height: h * 2 }} />
              ))}
            </div>
          </div>
        </div>

        {/* Screen content */}
        <div className="relative flex flex-1 flex-col overflow-hidden bg-[#F7F5F1]">
          <AnimatePresence mode="wait">
            <motion.div
              key={screen}
              initial={{ opacity: 0, x: 14 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -14 }}
              transition={{ duration: 0.18 }}
              className="flex flex-1 flex-col overflow-hidden"
            >
              {screen === "tasks"     && <TasksScreen />}
              {screen === "transport" && <TransportScreen />}
              {screen === "inbox"     && <InboxScreen />}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Bottom nav */}
        <div className="flex items-center justify-around border-t border-sand/60 bg-white px-2 pt-2 pb-5">
          {NAV.map(({ id, icon: Icon, label }) => (
            <button
              key={id}
              onClick={() => setScreen(id as Screen)}
              className="flex flex-1 flex-col items-center gap-1 py-1 transition-colors"
            >
              <div className={cn(
                "flex size-9 items-center justify-center rounded-xl transition-colors",
                screen === id ? "bg-forest text-white" : "text-ink-soft"
              )}>
                <Icon size={18} strokeWidth={screen === id ? 2 : 1.75} />
              </div>
              <span className={cn(
                "text-[10px] font-medium",
                screen === id ? "text-forest" : "text-ink-soft"
              )}>
                {label}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
