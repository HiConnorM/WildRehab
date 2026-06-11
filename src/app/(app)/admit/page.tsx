"use client";

import Link from "next/link";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronRight, ChevronLeft, CheckCircle2, Loader2,
  Zap, ClipboardList, Inbox, Upload, User, MapPin,
  Stethoscope, Pill, Clipboard, Search,
} from "lucide-react";
import { Card, PageHeader } from "@/components/ui";
import { BlurFade, AnimatedCheckmark } from "@/components/motion";
import { cn } from "@/lib/utils";

// ─── Quick Admit ─────────────────────────────────────────────────────────────

function QuickAdmit() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading]     = useState(false);
  const [species, setSpecies]     = useState("");
  const [reason, setReason]       = useState("");
  const [location, setLocation]   = useState("");
  const [phone, setPhone]         = useState("");

  function admit() {
    if (!species || !reason) return;
    setLoading(true);
    setTimeout(() => { setLoading(false); setSubmitted(true); }, 1200);
  }

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex flex-col items-center gap-5 py-10 text-center"
      >
        <div className="flex size-16 items-center justify-center rounded-full bg-[#EBF2E7]">
          <CheckCircle2 size={32} className="text-moss" />
        </div>
        <div>
          <p className="text-xl font-semibold text-forest">Patient admitted — Case 26-43</p>
          <p className="mt-1 text-sm text-ink-soft">
            {species} · {reason} · {new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
          </p>
        </div>
        <div className="flex flex-wrap justify-center gap-2">
          <Link href="/patients/p-0042" className="rounded-xl bg-forest px-4 py-2.5 text-sm font-semibold text-white hover:bg-forest-deep transition-colors">
            Open patient record
          </Link>
          <button onClick={() => { setSubmitted(false); setSpecies(""); setReason(""); setLocation(""); setPhone(""); }}
            className="rounded-xl border border-sand/80 bg-white px-4 py-2.5 text-sm font-semibold text-forest hover:bg-sage-light transition-colors">
            Admit another patient
          </button>
          <button className="rounded-xl border border-sand/80 bg-white px-4 py-2.5 text-sm font-semibold text-ink-soft hover:bg-cream transition-colors">
            Print cage card
          </button>
        </div>
        <p className="text-xs text-ink-soft">Tasks created: Formula feeding q4h · Weight check daily</p>
      </motion.div>
    );
  }

  return (
    <Card className="p-6 max-w-lg mx-auto">
      <p className="mb-5 text-sm text-ink-soft leading-relaxed">
        Capture the essentials now. All other fields can be completed on the patient record after admission.
      </p>

      <div className="space-y-4">
        <div>
          <label className="label-xs">Species <span className="text-rust">*</span></label>
          <div className="relative mt-1">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-soft" />
            <input
              value={species}
              onChange={(e) => setSpecies(e.target.value)}
              placeholder="e.g. Eastern Gray Squirrel"
              className="input-field pl-9"
            />
          </div>
        </div>

        {/* Photo drop */}
        <div>
          <label className="label-xs">Intake photo</label>
          <button className="mt-1 flex w-full items-center justify-center gap-2 rounded-xl border-2 border-dashed border-sand/80 py-4 text-sm text-ink-soft hover:border-moss/50 hover:text-moss transition-colors">
            <Upload size={15} />
            Tap to add photo
          </button>
        </div>

        <div>
          <label className="label-xs">Reason for admission <span className="text-rust">*</span></label>
          <select value={reason} onChange={(e) => setReason(e.target.value)} className="input-field mt-1">
            <option value="">Select a reason...</option>
            {["Orphaned juvenile","Cat attack","Vehicle strike","Window strike","Fishing line / hook","Abnormal behavior","Unknown","Other"].map((r) => (
              <option key={r}>{r}</option>
            ))}
          </select>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="label-xs">Location found</label>
            <input value={location} onChange={(e) => setLocation(e.target.value)} placeholder="City, State" className="input-field mt-1" />
          </div>
          <div>
            <label className="label-xs">Finder phone</label>
            <input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="(985) 555-0000" className="input-field mt-1" />
          </div>
        </div>
      </div>

      <button
        onClick={admit}
        disabled={!species || !reason || loading}
        className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-forest py-3.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-forest-deep disabled:opacity-40"
      >
        {loading ? <><Loader2 size={15} className="animate-spin" /> Admitting...</> : "Admit Patient"}
      </button>
    </Card>
  );
}

// ─── Full Admit wizard steps ─────────────────────────────────────────────────

const STEPS = [
  { label: "Patient",       icon: Clipboard },
  { label: "Finder",        icon: User },
  { label: "Found Location",icon: MapPin },
  { label: "Intake Reason", icon: Stethoscope },
  { label: "Care Plan",     icon: Pill },
  { label: "Review",        icon: CheckCircle2 },
] as const;

type StepIdx = 0 | 1 | 2 | 3 | 4 | 5;

function StepIndicator({ current }: { current: StepIdx }) {
  return (
    <div className="mb-8 flex items-center gap-0">
      {STEPS.map((s, i) => {
        const done    = i < current;
        const active  = i === current;
        return (
          <div key={s.label} className="flex flex-1 items-center">
            <div className="flex flex-col items-center">
              <motion.div
                animate={{
                  backgroundColor: done ? "#6F8F72" : active ? "#1F3A2E" : "#E6E1D8",
                  scale: active ? 1.1 : 1,
                }}
                className="flex size-8 items-center justify-center rounded-full text-xs font-bold text-white shadow-sm"
              >
                {done ? <AnimatedCheckmark visible /> : <span className={active ? "text-white" : "text-ink-soft"}>{i + 1}</span>}
              </motion.div>
              <span className={cn("mt-1.5 text-[10px] font-medium hidden sm:block whitespace-nowrap", active ? "text-forest" : done ? "text-moss" : "text-ink-soft")}>
                {s.label}
              </span>
            </div>
            {i < STEPS.length - 1 && (
              <div className="flex-1 mx-1 mt-[-12px]">
                <motion.div
                  animate={{ backgroundColor: done ? "#6F8F72" : "#E6E1D8" }}
                  className="h-0.5 w-full rounded-full"
                />
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

const FIELD = "input-field";

function FullAdmit() {
  const [step, setStep] = useState<StepIdx>(0);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  function next() { if (step < 5) setStep((s) => (s + 1) as StepIdx); }
  function back() { if (step > 0) setStep((s) => (s - 1) as StepIdx); }
  function admit() {
    setLoading(true);
    setTimeout(() => { setLoading(false); setSubmitted(true); }, 1400);
  }

  if (submitted) {
    return (
      <motion.div initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }}
        className="flex flex-col items-center gap-5 py-10 text-center">
        <div className="flex size-16 items-center justify-center rounded-full bg-[#EBF2E7]">
          <CheckCircle2 size={32} className="text-moss" />
        </div>
        <div>
          <p className="text-xl font-semibold text-forest">Patient admitted — Case 26-43</p>
          <p className="mt-1 text-sm text-ink-soft">Eastern Gray Squirrel · Cat attack · record created</p>
        </div>
        <div className="flex flex-wrap justify-center gap-2">
          <Link href="/patients/p-0042" className="rounded-xl bg-forest px-4 py-2.5 text-sm font-semibold text-white hover:bg-forest-deep transition-colors">
            Open patient record
          </Link>
          <button onClick={() => { setSubmitted(false); setStep(0); }}
            className="rounded-xl border border-sand/80 bg-white px-4 py-2.5 text-sm font-semibold text-forest hover:bg-sage-light transition-colors">
            Admit another
          </button>
          <button className="rounded-xl border border-sand/80 bg-white px-4 py-2.5 text-sm font-semibold text-ink-soft hover:bg-cream transition-colors">
            Print cage card
          </button>
          <Link href="/tasks" className="rounded-xl border border-sand/80 bg-white px-4 py-2.5 text-sm font-semibold text-ink-soft hover:bg-cream transition-colors">
            View care tasks
          </Link>
        </div>
      </motion.div>
    );
  }

  return (
    <Card className="p-6 max-w-2xl mx-auto">
      <StepIndicator current={step} />

      <AnimatePresence mode="wait">
        <motion.div
          key={step}
          initial={{ opacity: 0, x: 16 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -16 }}
          transition={{ duration: 0.18 }}
        >
          {/* Step 1 – Patient */}
          {step === 0 && (
            <div className="space-y-4">
              <p className="text-[10px] font-semibold tracking-widest text-ink-soft uppercase mb-5">Step 1 — Patient details</p>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="label-xs">Case year</label>
                  <input defaultValue="2026" className={cn(FIELD, "mt-1")} />
                </div>
                <div>
                  <label className="label-xs">Next case #</label>
                  <input defaultValue="26-43" readOnly className={cn(FIELD, "mt-1 bg-cream/60")} />
                </div>
              </div>
              <div>
                <label className="label-xs">Common name / species <span className="text-rust">*</span></label>
                <div className="relative mt-1">
                  <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-soft" />
                  <input placeholder="e.g. Eastern Gray Squirrel" className={cn(FIELD, "pl-9")} />
                </div>
              </div>
              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="label-xs">Morph</label>
                  <input placeholder="Normal" className={cn(FIELD, "mt-1")} />
                </div>
                <div>
                  <label className="label-xs">No. of patients</label>
                  <input type="number" defaultValue="1" min="1" className={cn(FIELD, "mt-1")} />
                </div>
                <div>
                  <label className="label-xs">Date admitted</label>
                  <input type="date" className={cn(FIELD, "mt-1")} defaultValue="2026-06-11" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="label-xs">Reference number</label>
                  <input placeholder="e.g. RQ-1041" className={cn(FIELD, "mt-1")} />
                </div>
                <div>
                  <label className="label-xs">Microchip number</label>
                  <input placeholder="—" className={cn(FIELD, "mt-1")} />
                </div>
              </div>
            </div>
          )}

          {/* Step 2 – Finder */}
          {step === 1 && (
            <div className="space-y-4">
              <p className="text-[10px] font-semibold tracking-widest text-ink-soft uppercase mb-5">Step 2 — Finder / Rescuer</p>
              <div className="relative">
                <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-soft" />
                <input placeholder="Search existing people..." className={cn(FIELD, "pl-9")} />
              </div>
              <p className="text-center text-xs text-ink-soft">— or create new —</p>
              <div className="grid grid-cols-2 gap-3">
                <div><label className="label-xs">First name</label><input className={cn(FIELD, "mt-1")} /></div>
                <div><label className="label-xs">Last name</label><input className={cn(FIELD, "mt-1")} /></div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div><label className="label-xs">Phone</label><input placeholder="(985) 555-0000" className={cn(FIELD, "mt-1")} /></div>
                <div><label className="label-xs">Email</label><input type="email" className={cn(FIELD, "mt-1")} /></div>
              </div>
              <div className="flex items-center gap-6 pt-2">
                <label className="flex items-center gap-2 text-sm text-charcoal cursor-pointer">
                  <input type="checkbox" className="rounded border-sand/80" />
                  Volunteer
                </label>
                <label className="flex items-center gap-2 text-sm text-charcoal cursor-pointer">
                  <input type="checkbox" className="rounded border-sand/80" />
                  Member
                </label>
                <label className="flex items-center gap-2 text-sm text-charcoal cursor-pointer">
                  <input type="checkbox" className="rounded border-sand/80" />
                  No solicitation
                </label>
              </div>
              <div>
                <label className="label-xs">Donation</label>
                <div className="mt-1 grid grid-cols-2 gap-3">
                  <select className={FIELD}>
                    <option>None</option>
                    <option>Cash</option>
                    <option>Check</option>
                    <option>Card</option>
                  </select>
                  <input placeholder="Amount" type="number" className={FIELD} />
                </div>
              </div>
            </div>
          )}

          {/* Step 3 – Location */}
          {step === 2 && (
            <div className="space-y-4">
              <p className="text-[10px] font-semibold tracking-widest text-ink-soft uppercase mb-5">Step 3 — Found location</p>
              <div>
                <label className="label-xs">Date found <span className="text-rust">*</span></label>
                <input type="date" defaultValue="2026-06-11" className={cn(FIELD, "mt-1")} />
              </div>
              <div>
                <label className="label-xs">Address found</label>
                <input placeholder="Street address (optional)" className={cn(FIELD, "mt-1")} />
              </div>
              <div className="grid grid-cols-3 gap-3">
                <div><label className="label-xs">City <span className="text-rust">*</span></label><input defaultValue="Ponchatoula" className={cn(FIELD, "mt-1")} /></div>
                <div><label className="label-xs">Parish / County</label><input placeholder="Tangipahoa" className={cn(FIELD, "mt-1")} /></div>
                <div><label className="label-xs">State <span className="text-rust">*</span></label>
                  <select defaultValue="LA" className={cn(FIELD, "mt-1")}>
                    <option value="LA">Louisiana</option>
                    <option value="MS">Mississippi</option>
                    <option value="TX">Texas</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="label-xs">Transported by</label>
                <input placeholder="Volunteer name or organization" className={cn(FIELD, "mt-1")} />
              </div>
            </div>
          )}

          {/* Step 4 – Intake reason */}
          {step === 3 && (
            <div className="space-y-4">
              <p className="text-[10px] font-semibold tracking-widest text-ink-soft uppercase mb-5">Step 4 — Intake reason</p>
              <div>
                <label className="label-xs">Reason for admission <span className="text-rust">*</span></label>
                <select className={cn(FIELD, "mt-1")}>
                  {["Orphaned juvenile","Cat attack","Vehicle strike","Window strike","Fishing line / hook","Abnormal behavior","Unknown","Other"].map((r) => (
                    <option key={r}>{r}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="label-xs">Care by rescuer</label>
                <input placeholder="e.g. Kept warm in shoebox" className={cn(FIELD, "mt-1")} />
              </div>
              <div>
                <label className="label-xs">Notes about rescue</label>
                <textarea rows={4} placeholder="Describe the situation as the finder reported it..." className={cn(FIELD, "mt-1 resize-none")} />
              </div>
            </div>
          )}

          {/* Step 5 – Care plan */}
          {step === 4 && (
            <div className="space-y-4">
              <p className="text-[10px] font-semibold tracking-widest text-ink-soft uppercase mb-5">Step 5 — Initial care plan</p>
              <div>
                <label className="label-xs">Assign enclosure</label>
                <select className={cn(FIELD, "mt-1")}>
                  <option>Nursery · Cage 5 (available)</option>
                  <option>ICU · Incubator 3 (available)</option>
                  <option>Reptile Room · Tub 4 (available)</option>
                </select>
              </div>
              <div>
                <label className="label-xs">Initial tasks to create</label>
                <div className="mt-1 space-y-2">
                  {["Formula feeding q4h","Weight check daily","Medication order","Intake exam by veterinarian"].map((t) => (
                    <label key={t} className="flex items-center gap-2 text-sm text-charcoal cursor-pointer">
                      <input type="checkbox" defaultChecked={t !== "Medication order"} className="rounded border-sand/80" />
                      {t}
                    </label>
                  ))}
                </div>
              </div>
              <div>
                <label className="label-xs">Assigned caregiver</label>
                <select className={cn(FIELD, "mt-1")}>
                  <option>Thuy Vu</option>
                  <option>Jess Comeaux</option>
                  <option>Evening shift</option>
                  <option>Morning shift</option>
                </select>
              </div>
            </div>
          )}

          {/* Step 6 – Review */}
          {step === 5 && (
            <div>
              <p className="text-[10px] font-semibold tracking-widest text-ink-soft uppercase mb-5">Step 6 — Review &amp; admit</p>
              <div className="space-y-3">
                {[
                  { label: "Case",    value: "2026-43" },
                  { label: "Species", value: "Eastern Gray Squirrel" },
                  { label: "Reason",  value: "Cat attack" },
                  { label: "Found",   value: "Ponchatoula, LA · Jun 11, 2026" },
                  { label: "Finder",  value: "Sarah Bertrand · (985) 555-0142" },
                  { label: "Enclosure", value: "Nursery · Cage 5" },
                  { label: "Tasks",   value: "Feeding q4h, weight daily, intake exam" },
                ].map(({ label, value }) => (
                  <div key={label} className="flex items-start gap-3 rounded-xl bg-cream/60 px-4 py-3">
                    <span className="w-24 shrink-0 text-xs font-semibold text-ink-soft">{label}</span>
                    <span className="text-sm text-charcoal">{value}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </motion.div>
      </AnimatePresence>

      {/* Navigation buttons */}
      <div className="mt-8 flex items-center justify-between">
        <button
          onClick={back}
          disabled={step === 0}
          className="flex items-center gap-1.5 rounded-xl border border-sand/80 bg-white px-4 py-2.5 text-sm font-medium text-ink-soft hover:bg-cream transition-colors disabled:opacity-30"
        >
          <ChevronLeft size={14} /> Back
        </button>
        {step < 5 ? (
          <button
            onClick={next}
            className="flex items-center gap-1.5 rounded-xl bg-forest px-4 py-2.5 text-sm font-semibold text-white hover:bg-forest-deep transition-colors"
          >
            Continue <ChevronRight size={14} />
          </button>
        ) : (
          <button
            onClick={admit}
            disabled={loading}
            className="flex items-center gap-2 rounded-xl bg-forest px-5 py-2.5 text-sm font-semibold text-white hover:bg-forest-deep transition-colors disabled:opacity-60"
          >
            {loading ? <><Loader2 size={14} className="animate-spin" /> Admitting...</> : "Admit Patient"}
          </button>
        )}
      </div>
    </Card>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

type Mode = "quick" | "full";

export default function AdmitPage() {
  const [mode, setMode] = useState<Mode>("quick");

  return (
    <BlurFade>
      <PageHeader title="Admit Patient" subtitle="Add a new patient to care." />

      {/* Mode selector + shortcut */}
      <div className="mb-6 flex flex-wrap items-center gap-3">
        {(["quick", "full"] as const).map((m) => (
          <button
            key={m}
            onClick={() => setMode(m)}
            className={cn(
              "flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-all",
              mode === m
                ? "bg-forest text-white shadow-sm"
                : "border border-sand/80 bg-white text-ink-soft hover:bg-sage-light"
            )}
          >
            {m === "quick" ? <Zap size={14} /> : <ClipboardList size={14} />}
            {m === "quick" ? "Quick Admit" : "Full Admit"}
          </button>
        ))}
        <Link
          href="/inbox"
          className="flex items-center gap-2 rounded-xl border border-sand/60 bg-white px-4 py-2.5 text-sm font-medium text-ink-soft hover:bg-sage-light transition-colors"
        >
          <Inbox size={14} /> Admit from Rescue Request
        </Link>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={mode}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.18 }}
        >
          {mode === "quick" ? <QuickAdmit /> : <FullAdmit />}
        </motion.div>
      </AnimatePresence>
    </BlurFade>
  );
}
