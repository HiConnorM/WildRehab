"use client";

import Link from "next/link";
import {
  LifeBuoy, AlertTriangle, Truck, PawPrint, ChevronRight,
  ArrowRight, TrendingUp, Plus, ClipboardList, UserPlus, ShieldCheck,
} from "lucide-react";
import { BlurFade, MotionCard, StaggerItem, StaggerList } from "@/components/motion";
import { Badge, Card, SectionHeader, StatCard, StatusBadge } from "@/components/ui";
import { SpeciesIcon } from "@/components/SpeciesIcon";
import { careTasks, dataHealth, impact, patients, rescueRequests } from "@/lib/data";
import { cn } from "@/lib/utils";

export default function Dashboard() {
  const urgentRescues = rescueRequests.filter(
    (r) => r.urgency === "High" && !["Referred", "Closed", "Duplicate"].includes(r.status)
  );
  const dueTasks = careTasks.filter((t) => t.status === "due" || t.status === "overdue");
  const releaseCandidates = patients.filter((p) => p.status === "Release Candidate");
  const inCareCount = patients.filter((p) =>
    ["In Care", "Critical", "Stable", "Quarantine", "Pre-release", "Release Candidate"].includes(p.status)
  ).length + 19;

  return (
    <BlurFade>
      {/* Header */}
      <div className="mb-6">
        <p className="text-sm text-ink-soft">Wednesday, June 11 · Geaux Wild Rehab, Ponchatoula LA</p>
        <h1 className="mt-0.5 text-[26px] font-semibold tracking-tight text-forest">
          Rescue Command Center
        </h1>
      </div>

      {/* Quick actions */}
      <div className="mb-6 flex flex-wrap gap-2">
        <Link href="/admit"
          className="inline-flex items-center gap-2 rounded-xl bg-forest px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-forest-deep transition-colors">
          <Plus size={14} strokeWidth={2.5} /> Admit Patient
        </Link>
        <Link href="/inbox"
          className="inline-flex items-center gap-2 rounded-xl border border-sand/80 bg-white px-4 py-2.5 text-sm font-medium text-forest hover:bg-sage-light transition-colors shadow-sm">
          <LifeBuoy size={14} /> New Rescue
        </Link>
        <Link href="/tasks"
          className="inline-flex items-center gap-2 rounded-xl border border-sand/80 bg-white px-4 py-2.5 text-sm font-medium text-forest hover:bg-sage-light transition-colors shadow-sm">
          <ClipboardList size={14} /> Log Task
        </Link>
        <Link href="/people"
          className="inline-flex items-center gap-2 rounded-xl border border-sand/80 bg-white px-4 py-2.5 text-sm font-medium text-forest hover:bg-sage-light transition-colors shadow-sm">
          <UserPlus size={14} /> Add Person
        </Link>
      </div>

      {/* KPI row */}
      <div className="mb-7 grid grid-cols-2 gap-3 lg:grid-cols-4">
        <StatCard label="Urgent intakes"    value={urgentRescues.length} hint="in rescue inbox"        tone="alert" icon={LifeBuoy}      href="/inbox" />
        <StatCard label="Tasks due now"     value={dueTasks.length}      hint="1 overdue medication"    tone="warn"  icon={AlertTriangle} href="/tasks" />
        <StatCard label="Active transports" value={2}                    hint="1 animal en route"                    icon={Truck}         href="/transport" />
        <StatCard label="Patients in care"  value={inCareCount}          hint={`${releaseCandidates.length} release candidate`} tone="good" icon={PawPrint} href="/patients" />
      </div>

      <div className="grid gap-6 lg:grid-cols-5">
        {/* Left column */}
        <div className="lg:col-span-3 space-y-6">
          {/* Needs attention */}
          <div>
            <SectionHeader action={
              <Link href="/inbox" className="flex items-center gap-1 text-xs font-medium text-moss hover:text-forest">
                Open inbox <ArrowRight size={12} />
              </Link>
            }>
              Needs attention now
            </SectionHeader>
            <StaggerList className="space-y-2.5">
              {urgentRescues.slice(0, 2).map((r) => (
                <StaggerItem key={r.id}>
                  <Link href={`/inbox/${r.id}`} className="block">
                    <MotionCard urgent className="flex items-center gap-3.5 p-3.5">
                      <SpeciesIcon species={r.species} />
                      <div className="min-w-0 flex-1">
                        <p className="font-semibold text-charcoal">{r.headline}</p>
                        <p className="mt-0.5 text-sm text-ink-soft">{r.location} · {r.submittedAgo} · {r.photoCount} photos</p>
                      </div>
                      <Badge variant="danger">
                        <span className="size-1.5 rounded-full bg-current glow-dot" />
                        High
                      </Badge>
                    </MotionCard>
                  </Link>
                </StaggerItem>
              ))}
              <StaggerItem>
                <Link href="/tasks" className="block">
                  <MotionCard className="flex items-center gap-3.5 border-rust/30 bg-rust-light/30 p-3.5">
                    <SpeciesIcon species="Red-shouldered Hawk" />
                    <div className="min-w-0 flex-1">
                      <p className="font-semibold text-rust">Overdue: Meloxicam — Red-shouldered Hawk</p>
                      <p className="mt-0.5 text-sm text-ink-soft">Due 1:00 PM · assigned to M. Okafor</p>
                    </div>
                    <StatusBadge label="Critical" />
                  </MotionCard>
                </Link>
              </StaggerItem>
            </StaggerList>
          </div>

          {/* Today's schedule */}
          <div>
            <SectionHeader action={
              <Link href="/tasks" className="flex items-center gap-1 text-xs font-medium text-moss hover:text-forest">
                All tasks <ArrowRight size={12} />
              </Link>
            }>
              Today&apos;s schedule
            </SectionHeader>
            <Card>
              {careTasks.filter((t) => t.status !== "done").slice(0, 5).map((t) => (
                <Link key={t.id} href={`/patients/${t.patientId}`}
                  className="flex items-center gap-3 border-b border-sand/50 px-4 py-3 last:border-0 transition-colors hover:bg-cream/60">
                  <span className={cn("w-16 shrink-0 text-sm font-semibold tabular-nums",
                    t.status === "overdue" ? "text-rust" : "text-charcoal")}>
                    {t.dueAt}
                  </span>
                  <div className={cn("size-2 shrink-0 rounded-full",
                    t.status === "overdue" ? "bg-rust glow-dot" :
                    t.status === "due"     ? "bg-amber" : "bg-sand")} />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium text-charcoal">{t.type}: {t.title}</p>
                    <p className="truncate text-xs text-ink-soft">{t.patientLabel}</p>
                  </div>
                  <span className="text-xs text-ink-soft">{t.assignee}</span>
                </Link>
              ))}
            </Card>
          </div>
        </div>

        {/* Right rail */}
        <div className="lg:col-span-2 space-y-6">
          {/* Patient status breakdown */}
          <div>
            <SectionHeader>Patients by status</SectionHeader>
            <Card className="p-4 space-y-3">
              {[
                { label: "In Care",          count: 14, pct: 100, color: "from-forest to-moss" },
                { label: "Critical",          count: 2,  pct: 14,  color: "from-rust to-rust/70" },
                { label: "Stable",            count: 5,  pct: 36,  color: "from-sage to-sage/60" },
                { label: "Release Candidate", count: 3,  pct: 21,  color: "from-moss to-sage" },
              ].map((s) => (
                <div key={s.label} className="flex items-center gap-3">
                  <span className="w-36 shrink-0 text-sm text-charcoal">{s.label}</span>
                  <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-sand/60">
                    <div className={cn("h-full rounded-full bg-gradient-to-r progress-bar-fill", s.color)}
                      style={{ width: `${s.pct}%` }} />
                  </div>
                  <span className="w-5 text-right text-sm font-semibold text-forest">{s.count}</span>
                </div>
              ))}
            </Card>
          </div>

          {/* Release candidates */}
          <div>
            <SectionHeader>Release candidates</SectionHeader>
            {releaseCandidates.map((p) => (
              <Link key={p.id} href={`/patients/${p.id}`} className="block mb-2">
                <MotionCard className="flex items-center gap-3 p-3.5">
                  <SpeciesIcon species={p.species} size="sm" />
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold text-forest truncate">{p.species}</p>
                    <p className="text-xs text-ink-soft truncate">{p.nextTask}</p>
                  </div>
                  <StatusBadge label={p.status} />
                  <ChevronRight size={14} className="shrink-0 text-ink-soft/50" />
                </MotionCard>
              </Link>
            ))}
          </div>

          {/* Data health chip */}
          <Link href="/data-health"
            className="flex items-center gap-3 rounded-2xl border border-amber/30 bg-amber-light px-4 py-3 hover:border-amber/50 transition-colors">
            <ShieldCheck size={18} className="shrink-0 text-amber" />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-charcoal">Data Health: {dataHealth.score}%</p>
              <p className="text-xs text-ink-soft">{dataHealth.totalIssues} records need attention before annual report</p>
            </div>
            <ChevronRight size={14} className="shrink-0 text-amber/60" />
          </Link>

          {/* Monthly snapshot */}
          <div>
            <SectionHeader action={
              <Link href="/impact" className="flex items-center gap-1 text-xs font-medium text-moss hover:text-forest">
                Full report <ArrowRight size={12} />
              </Link>
            }>
              {impact.month} snapshot
            </SectionHeader>
            <Card className="p-4">
              <div className="grid grid-cols-2 gap-4">
                {[
                  { n: impact.admitted,       label: "admitted",  color: "text-forest" },
                  { n: impact.released,       label: "released",  color: "text-moss" },
                  { n: impact.speciesHelped,  label: "species",   color: "text-forest" },
                  { n: impact.volunteerHours, label: "vol. hours",color: "text-forest" },
                ].map((s) => (
                  <div key={s.label}>
                    <p className={cn("text-2xl font-semibold tabular-nums", s.color)}>{s.n}</p>
                    <p className="text-xs text-ink-soft">{s.label}</p>
                  </div>
                ))}
              </div>
              <div className="mt-3 flex items-center gap-1.5 rounded-lg bg-sage-light/60 px-3 py-2 text-xs font-medium text-moss">
                <TrendingUp size={12} />
                {impact.releaseRate}% release rate this month
              </div>
            </Card>
          </div>
        </div>
      </div>
    </BlurFade>
  );
}
