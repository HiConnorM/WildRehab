"use client";

import Link from "next/link";
import { useState } from "react";
import { Search, ChevronRight } from "lucide-react";
import { Card, PageHeader, StatusBadge } from "@/components/ui";
import { BlurFade, MotionCard, StaggerItem, StaggerList } from "@/components/motion";
import { SpeciesIcon } from "@/components/SpeciesIcon";
import { patients } from "@/lib/data";

const filters = ["All", "In Care", "Critical", "Stable", "Release Candidate", "Released"] as const;

export default function Patients() {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");
  const [query, setQuery] = useState("");

  const visible = patients.filter((p) => {
    const matchFilter = filter === "All" || p.status === filter;
    const q = query.toLowerCase();
    const matchSearch = !q || p.species.toLowerCase().includes(q) || p.caseNumber.includes(q) || p.intakeReason.toLowerCase().includes(q);
    return matchFilter && matchSearch;
  });

  return (
    <BlurFade>
      <PageHeader
        title="Patients"
        subtitle="24 animals currently in care · 126 admitted this month"
      />

      <div className="mb-5 flex flex-wrap items-center gap-3">
        {/* Search */}
        <div className="relative">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-soft" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search case, species, reason…"
            className="h-9 w-72 rounded-lg border border-sand/80 bg-white pl-8 pr-3 text-sm placeholder:text-ink-soft/50 focus:border-moss focus:outline-none focus:ring-2 focus:ring-moss/10 transition-all"
          />
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-1.5">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`rounded-full px-3.5 py-1.5 text-sm font-medium transition-all duration-150 ${
                filter === f
                  ? "bg-forest text-white shadow-sm"
                  : "border border-sand/80 bg-white text-ink-soft hover:bg-sage-light hover:text-forest"
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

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
              <Search size={18} className="text-moss" />
            </div>
            <p className="font-semibold text-forest">No patients match</p>
            <p className="mt-1 text-sm text-ink-soft">Try a different search or filter.</p>
          </Card>
        )}
      </StaggerList>
    </BlurFade>
  );
}
