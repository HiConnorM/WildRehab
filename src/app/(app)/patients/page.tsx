"use client";

import Link from "next/link";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search, ChevronRight, LayoutList, LayoutGrid, Filter, Bookmark,
  Calendar, MapPin, Tag, SlidersHorizontal,
} from "lucide-react";
import { Card, PageHeader, StatusBadge } from "@/components/ui";
import { BlurFade, MotionCard, StaggerItem, StaggerList } from "@/components/motion";
import { SpeciesIcon } from "@/components/SpeciesIcon";
import { patients, segments, type PatientSegment } from "@/lib/data";
import { cn } from "@/lib/utils";

// ─── Filter state ─────────────────────────────────────────────────────────────

const STATUS_CHIPS = ["All", "In Care", "Critical", "Stable", "Pre-release", "Release Candidate", "Released"] as const;
type StatusFilter = (typeof STATUS_CHIPS)[number];

const SPECIES_QUICK = ["All species", "Songbird", "Raptor", "Mammal", "Reptile", "Waterfowl"] as const;

// ─── Card view ────────────────────────────────────────────────────────────────

function PatientCard({ patient }: { patient: typeof patients[0] }) {
  return (
    <Link href={`/patients/${patient.id}`} className="block">
      <MotionCard className="flex flex-col gap-3 p-4">
        <div className="flex items-start justify-between">
          <SpeciesIcon species={patient.species} size="lg" />
          <StatusBadge label={patient.status} />
        </div>
        <div>
          <p className="font-semibold text-charcoal leading-tight">{patient.species}</p>
          <p className="text-xs text-ink-soft mt-0.5">#{patient.caseNumber} · {patient.ageClass}</p>
        </div>
        <div className="space-y-1 text-xs text-ink-soft">
          <p className="truncate">{patient.intakeReason}</p>
          <p>{patient.enclosure} · {patient.currentWeight}</p>
        </div>
        {patient.nextTask !== "—" && (
          <div className="rounded-lg bg-sage-light/60 px-2.5 py-1.5 text-xs font-medium text-moss truncate">
            Next: {patient.nextTask}
          </div>
        )}
      </MotionCard>
    </Link>
  );
}

// ─── Segment chip ─────────────────────────────────────────────────────────────

function SegmentChip({
  seg,
  active,
  onClick,
}: {
  seg: PatientSegment;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors",
        active
          ? "border-forest bg-forest text-white"
          : "border-sand/80 bg-white text-ink-soft hover:border-moss/60 hover:text-forest"
      )}
    >
      <Bookmark size={10} strokeWidth={2.5} className={active ? "fill-white" : ""} />
      {seg.name}
      <span className={cn("rounded-full px-1.5 py-0.5 text-[9px] font-bold",
        active ? "bg-white/20 text-white" : "bg-sand/50 text-ink-soft")}>
        {seg.count}
      </span>
    </button>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function PatientsPage() {
  const [query, setQuery]           = useState("");
  const [status, setStatus]         = useState<StatusFilter>("All");
  const [species, setSpecies]       = useState("All species");
  const [activeSegment, setSegment] = useState<string | null>(null);
  const [view, setView]             = useState<"list" | "cards">("list");
  const [showMore, setShowMore]     = useState(false);

  function toggleSegment(id: string) {
    if (activeSegment === id) {
      setSegment(null);
      setStatus("All");
    } else {
      setSegment(id);
      const seg = segments.find((s) => s.id === id)!;
      const statusFilter = seg.filters.find((f) => f.label === "Status");
      setStatus(statusFilter ? (statusFilter.value as StatusFilter) : "All");
    }
  }

  const visible = patients.filter((p) => {
    const q = query.toLowerCase();
    const matchSearch = !q
      || p.species.toLowerCase().includes(q)
      || p.caseNumber.includes(q)
      || p.intakeReason.toLowerCase().includes(q);
    const matchStatus  = status === "All" || p.status === status;
    const matchSpecies = species === "All species"
      || (() => {
        const s = species.toLowerCase();
        const sp = p.species.toLowerCase();
        if (s === "raptor") return sp.includes("hawk") || sp.includes("owl") || sp.includes("falcon") || sp.includes("eagle") || sp.includes("kestrel");
        if (s === "songbird") return sp.includes("warbler") || sp.includes("sparrow") || sp.includes("finch") || sp.includes("robin") || sp.includes("wren") || sp.includes("jay") || sp.includes("catbird") || sp.includes("flicker") || sp.includes("mocking") || sp.includes("vireo");
        if (s === "mammal") return sp.includes("squirrel") || sp.includes("opossum") || sp.includes("rabbit") || sp.includes("raccoon") || sp.includes("fox") || sp.includes("deer");
        if (s === "reptile") return sp.includes("snake") || sp.includes("turtle") || sp.includes("lizard");
        if (s === "waterfowl") return sp.includes("duck") || sp.includes("heron") || sp.includes("pelican") || sp.includes("egret") || sp.includes("crane");
        return true;
      })();
    return matchSearch && matchStatus && matchSpecies;
  });

  const activeSegData = segments.find((s) => s.id === activeSegment);

  return (
    <BlurFade>
      <PageHeader title="Patients" subtitle="24 in care · 126 admitted this month" />

      {/* Saved segments */}
      <div className="mb-4">
        <div className="flex items-center gap-1.5 mb-2">
          <Bookmark size={11} className="text-ink-soft/60" />
          <span className="text-[11px] font-semibold uppercase tracking-wider text-ink-soft/60">Saved segments</span>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {segments.map((seg) => (
            <SegmentChip key={seg.id} seg={seg} active={activeSegment === seg.id} onClick={() => toggleSegment(seg.id)} />
          ))}
        </div>
        <AnimatePresence>
          {activeSegData && (
            <motion.div
              initial={{ opacity: 0, height: 0, marginTop: 0 }}
              animate={{ opacity: 1, height: "auto", marginTop: 8 }}
              exit={{ opacity: 0, height: 0, marginTop: 0 }}
              className="overflow-hidden"
            >
              <div className="flex flex-wrap items-center gap-2 rounded-xl border border-forest/15 bg-forest/5 px-3.5 py-2.5 text-xs text-forest">
                <span className="font-semibold">{activeSegData.name}:</span>
                <span className="text-ink-soft">{activeSegData.description}</span>
                {activeSegData.filters.map((f) => (
                  <span key={f.label} className="rounded-full border border-forest/20 bg-white px-2 py-0.5 font-medium">
                    {f.label}: {f.value}
                  </span>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Search + view toggle */}
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <div className="relative flex-1 min-w-56 max-w-80">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-soft" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search case, species, reason…"
            className="input-field pl-9 h-9"
          />
        </div>

        <div className="flex items-center gap-1.5 ml-auto">
          {/* More filters toggle */}
          <button
            onClick={() => setShowMore((v) => !v)}
            className={cn(
              "flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-medium transition-colors",
              showMore
                ? "border-forest bg-forest/5 text-forest"
                : "border-sand/80 bg-white text-ink-soft hover:bg-sage-light hover:text-forest"
            )}
          >
            <SlidersHorizontal size={13} /> More filters
          </button>

          {/* View toggle */}
          <div className="flex rounded-xl border border-sand/80 bg-white overflow-hidden">
            <button
              onClick={() => setView("list")}
              className={cn("flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium transition-colors",
                view === "list" ? "bg-forest text-white" : "text-ink-soft hover:bg-cream")}
            >
              <LayoutList size={13} />
            </button>
            <button
              onClick={() => setView("cards")}
              className={cn("flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium transition-colors border-l border-sand/80",
                view === "cards" ? "bg-forest text-white" : "text-ink-soft hover:bg-cream")}
            >
              <LayoutGrid size={13} />
            </button>
          </div>
        </div>
      </div>

      {/* Status filter chips */}
      <div className="mb-3 flex flex-wrap gap-1.5">
        {STATUS_CHIPS.map((f) => (
          <button
            key={f}
            onClick={() => { setStatus(f); setSegment(null); }}
            className={cn(
              "rounded-full px-3 py-1 text-xs font-medium transition-all",
              status === f && !activeSegment
                ? "bg-forest text-white shadow-sm"
                : "border border-sand/80 bg-white text-ink-soft hover:bg-sage-light hover:text-forest"
            )}
          >
            {f}
          </button>
        ))}
      </div>

      {/* Expanded filters */}
      <AnimatePresence>
        {showMore && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            <div className="mb-4 rounded-2xl border border-sand/60 bg-white p-4 shadow-sm">
              <div className="grid gap-4 sm:grid-cols-3">
                <div>
                  <div className="flex items-center gap-1.5 mb-2">
                    <Tag size={11} className="text-ink-soft" />
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-ink-soft">Species group</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {SPECIES_QUICK.map((sp) => (
                      <button key={sp} onClick={() => setSpecies(sp)}
                        className={cn("rounded-full px-2.5 py-1 text-xs font-medium transition-all",
                          species === sp
                            ? "bg-moss text-white"
                            : "border border-sand/80 bg-cream text-ink-soft hover:border-moss/60 hover:text-forest"
                        )}>
                        {sp}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="flex items-center gap-1.5 mb-2">
                    <Calendar size={11} className="text-ink-soft" />
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-ink-soft">Date range</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {["This month", "This year", "All time"].map((d) => (
                      <button key={d} className="rounded-full border border-sand/80 bg-cream px-2.5 py-1 text-xs font-medium text-ink-soft hover:border-moss/60 hover:text-forest transition-all">
                        {d}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="flex items-center gap-1.5 mb-2">
                    <MapPin size={11} className="text-ink-soft" />
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-ink-soft">Location found</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {["Ponchatoula", "Hammond", "Covington", "New Orleans"].map((loc) => (
                      <button key={loc} className="rounded-full border border-sand/80 bg-cream px-2.5 py-1 text-xs font-medium text-ink-soft hover:border-moss/60 hover:text-forest transition-all">
                        {loc}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Result count */}
      <div className="mb-3 flex items-center justify-between">
        <p className="text-xs text-ink-soft">
          Showing <span className="font-semibold text-charcoal">{visible.length}</span> patient{visible.length !== 1 ? "s" : ""}
          {activeSegData ? ` · ${activeSegData.name}` : ""}
        </p>
        {(query || status !== "All" || species !== "All species" || activeSegment) && (
          <button
            onClick={() => { setQuery(""); setStatus("All"); setSpecies("All species"); setSegment(null); }}
            className="text-xs font-medium text-rust hover:underline"
          >
            Clear filters
          </button>
        )}
      </div>

      {/* Patient list / grid */}
      <AnimatePresence mode="wait">
        <motion.div key={view} initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.15 }}>
          {view === "list" ? (
            <StaggerList className="space-y-2">
              {visible.map((p) => (
                <StaggerItem key={p.id}>
                  <Link href={`/patients/${p.id}`} className="block">
                    <MotionCard className="flex items-center gap-4 p-3.5">
                      <SpeciesIcon species={p.species} />
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-semibold text-charcoal">{p.species}</span>
                          <span className="text-sm text-ink-soft">#{p.caseNumber}</span>
                          <StatusBadge label={p.status} />
                        </div>
                        <p className="mt-0.5 truncate text-sm text-ink-soft">
                          {p.ageClass} · {p.intakeReason} · admitted {p.intakeDate}
                        </p>
                      </div>
                      <div className="hidden text-right text-sm sm:block">
                        <p className="font-semibold text-charcoal">{p.currentWeight}</p>
                        <p className="text-xs text-ink-soft">{p.enclosure}</p>
                      </div>
                      <div className="hidden w-40 text-right text-xs text-ink-soft md:block">
                        {p.nextTask !== "—" && (
                          <>
                            <p className="font-medium text-forest">Next</p>
                            <p className="truncate">{p.nextTask}</p>
                          </>
                        )}
                      </div>
                      <ChevronRight size={15} className="shrink-0 text-ink-soft/40" />
                    </MotionCard>
                  </Link>
                </StaggerItem>
              ))}

              {visible.length === 0 && (
                <Card className="p-12 text-center">
                  <div className="mx-auto mb-3 flex size-11 items-center justify-center rounded-full bg-sage-light">
                    <Filter size={18} className="text-moss" />
                  </div>
                  <p className="font-semibold text-forest">No patients match</p>
                  <p className="mt-1 text-sm text-ink-soft">Try clearing filters or broadening your search.</p>
                </Card>
              )}
            </StaggerList>
          ) : (
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {visible.map((p, i) => (
                <motion.div key={p.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04, duration: 0.2 }}>
                  <PatientCard patient={p} />
                </motion.div>
              ))}
              {visible.length === 0 && (
                <div className="col-span-full">
                  <Card className="p-12 text-center">
                    <div className="mx-auto mb-3 flex size-11 items-center justify-center rounded-full bg-sage-light">
                      <Filter size={18} className="text-moss" />
                    </div>
                    <p className="font-semibold text-forest">No patients match</p>
                    <p className="mt-1 text-sm text-ink-soft">Try clearing filters or broadening your search.</p>
                  </Card>
                </div>
              )}
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </BlurFade>
  );
}
