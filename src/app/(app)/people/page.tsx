"use client";

import Link from "next/link";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search, Plus, Download, Lock, Phone, Mail,
  AlertTriangle, Check, ChevronRight, Users,
} from "lucide-react";
import { Badge, Card, PageHeader } from "@/components/ui";
import { BlurFade, StaggerItem, StaggerList } from "@/components/motion";
import { people, type PersonRole } from "@/lib/data";
import { cn } from "@/lib/utils";

// ─── Role badge colour map ────────────────────────────────────────────────────

const roleTone: Record<PersonRole, string> = {
  Finder:           "bg-[#EAF1F8] text-[#3B6FA0]",
  Rescuer:          "bg-[#EAF1F8] text-[#3B6FA0]",
  "Reporting Party":"bg-sand/60 text-ink-soft",
  Volunteer:        "bg-[#EBF2E7] text-[#3E6B2C]",
  Transporter:      "bg-amber-light text-amber",
  Member:           "bg-sage-light text-moss",
  Donor:            "bg-amber-light text-[#8a6420]",
  Staff:            "bg-forest text-white",
  Veterinarian:     "bg-rust-light text-rust",
};

type RoleFilter = PersonRole | "All";

const ROLE_FILTERS: RoleFilter[] = ["All", "Staff", "Volunteer", "Donor", "Member", "Veterinarian", "Rescuer"];

// ─── Duplicate merge banner ───────────────────────────────────────────────────

function DupeBanner({ onMerge }: { onMerge: () => void }) {
  const [dismissed, setDismissed] = useState(false);
  const [merging, setMerging]     = useState(false);
  const [done, setDone]           = useState(false);

  if (dismissed) return null;

  function merge() {
    setMerging(true);
    setTimeout(() => { setMerging(false); setDone(true); }, 1000);
    setTimeout(() => { setDone(false); setDismissed(true); onMerge(); }, 2200);
  }

  return (
    <motion.div
      layout
      exit={{ opacity: 0, height: 0, marginBottom: 0 }}
      className="mb-5 flex items-center gap-3 rounded-2xl border border-amber/40 bg-amber-light px-4 py-3"
    >
      <AlertTriangle size={16} className="shrink-0 text-amber" />
      <div className="flex-1 min-w-0">
        <p className="text-sm font-semibold text-charcoal">Possible duplicate: Connor Morgan ↔ C. Morgan</p>
        <p className="text-xs text-ink-soft">Same phone number · (985) 562-6931 · merged record will keep all history</p>
      </div>
      <div className="flex shrink-0 gap-2">
        <Link href="/people/per-006" className="rounded-lg border border-amber/40 bg-white px-3 py-1.5 text-xs font-medium text-charcoal hover:bg-cream transition-colors">
          Review
        </Link>
        <button
          onClick={merge}
          disabled={merging || done}
          className="flex items-center gap-1.5 rounded-lg bg-forest px-3 py-1.5 text-xs font-semibold text-white hover:bg-forest-deep transition-colors disabled:opacity-70"
        >
          {done ? <><Check size={12} /> Merged</> : merging ? "Merging..." : "Merge"}
        </button>
        <button onClick={() => setDismissed(true)} className="text-ink-soft hover:text-charcoal text-xs px-1 transition-colors">
          Dismiss
        </button>
      </div>
    </motion.div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function PeoplePage() {
  const [query, setQuery]           = useState("");
  const [roleFilter, setRoleFilter] = useState<RoleFilter>("All");
  const [merged, setMerged]         = useState(false);

  const visible = people.filter((p) => {
    // hide the dupe target after merge
    if (merged && p.id === "per-007") return false;
    const matchesRole = roleFilter === "All" || p.roles.includes(roleFilter as PersonRole);
    const q = query.toLowerCase();
    const matchesQuery =
      !q ||
      `${p.firstName} ${p.lastName}`.toLowerCase().includes(q) ||
      p.email.toLowerCase().includes(q) ||
      p.phone.includes(q) ||
      p.city?.toLowerCase().includes(q) ||
      p.roles.some((r) => r.toLowerCase().includes(q));
    return matchesRole && matchesQuery;
  });

  return (
    <BlurFade>
      <PageHeader
        title="People"
        subtitle="Finders, volunteers, donors, vets, and staff — one unified record per person."
        action={
          <div className="flex gap-2">
            <button className="inline-flex items-center gap-2 rounded-lg border border-sand/80 bg-white px-3.5 py-2 text-sm font-medium text-forest hover:bg-sage-light transition-colors shadow-sm">
              <Download size={14} /> Export
            </button>
            <button className="inline-flex items-center gap-2 rounded-lg bg-forest px-3.5 py-2 text-sm font-medium text-white hover:bg-forest-deep transition-colors shadow-sm">
              <Plus size={14} /> Add Person
            </button>
          </div>
        }
      />

      {/* Dupe banner */}
      <AnimatePresence>
        {!merged && <DupeBanner onMerge={() => setMerged(true)} />}
      </AnimatePresence>

      {/* Search + role filter */}
      <div className="mb-4 flex flex-wrap items-center gap-2">
        <div className="relative flex-1 min-w-52">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-soft" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search name, phone, email, role..."
            className="input-field pl-9"
          />
        </div>
        <div className="flex flex-wrap gap-1.5">
          {ROLE_FILTERS.map((r) => (
            <button
              key={r}
              onClick={() => setRoleFilter(r)}
              className={cn(
                "rounded-full px-3 py-1.5 text-xs font-medium transition-all",
                roleFilter === r
                  ? "bg-forest text-white shadow-sm"
                  : "border border-sand/70 bg-white text-ink-soft hover:bg-sage-light hover:text-forest"
              )}
            >
              {r}
            </button>
          ))}
        </div>
      </div>

      {/* Count */}
      <p className="mb-3 text-sm text-ink-soft">{visible.length} {visible.length === 1 ? "person" : "people"}</p>

      {/* People list */}
      <Card>
        <StaggerList>
          <AnimatePresence>
            {visible.map((person) => (
              <StaggerItem key={person.id}>
                <motion.div layout exit={{ opacity: 0, height: 0 }}>
                  <Link
                    href={`/people/${person.id}`}
                    className="flex items-center gap-4 border-b border-sand/50 px-4 py-4 last:border-0 hover:bg-cream/50 transition-colors group"
                  >
                    {/* Avatar */}
                    <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-sage-light text-sm font-bold text-moss">
                      {person.firstName[0]}{person.lastName[0]}
                    </div>

                    {/* Name + contact */}
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <p className="font-semibold text-charcoal">
                          {person.firstName} {person.lastName}
                        </p>
                        {person.noSolicitation && (
                          <span title="No solicitation" className="flex items-center gap-1 text-[10px] text-ink-soft">
                            <Lock size={10} /> No solicitation
                          </span>
                        )}
                      </div>
                      <div className="mt-0.5 flex flex-wrap items-center gap-x-3 gap-y-0.5 text-xs text-ink-soft">
                        {person.phone && (
                          <span className="flex items-center gap-1"><Phone size={10} />{person.phone}</span>
                        )}
                        {person.email && (
                          <span className="flex items-center gap-1"><Mail size={10} />{person.email}</span>
                        )}
                        {person.city && <span>{person.city}, {person.state}</span>}
                      </div>
                    </div>

                    {/* Roles */}
                    <div className="hidden sm:flex flex-wrap gap-1 max-w-[200px]">
                      {person.roles.slice(0, 3).map((r) => (
                        <span key={r} className={cn("rounded-full px-2 py-0.5 text-[10px] font-semibold", roleTone[r])}>
                          {r}
                        </span>
                      ))}
                    </div>

                    {/* Stats */}
                    <div className="hidden lg:flex shrink-0 items-center gap-5 text-xs text-ink-soft">
                      {person.rescueCount > 0 && (
                        <span className="text-center">
                          <p className="font-semibold text-charcoal">{person.rescueCount}</p>
                          <p>rescues</p>
                        </span>
                      )}
                      {person.volunteerHours > 0 && (
                        <span className="text-center">
                          <p className="font-semibold text-charcoal">{person.volunteerHours}h</p>
                          <p>volunteer</p>
                        </span>
                      )}
                      {person.donationTotal > 0 && (
                        <span className="text-center">
                          <p className="font-semibold text-charcoal">${person.donationTotal}</p>
                          <p>given</p>
                        </span>
                      )}
                    </div>

                    <ChevronRight size={14} className="shrink-0 text-sand group-hover:text-moss transition-colors" />
                  </Link>
                </motion.div>
              </StaggerItem>
            ))}
          </AnimatePresence>
          {visible.length === 0 && (
            <div className="flex flex-col items-center gap-2 py-12 text-center">
              <Users size={22} className="text-sand" />
              <p className="font-semibold text-forest">No people match that filter</p>
              <button onClick={() => { setQuery(""); setRoleFilter("All"); }} className="text-sm text-moss hover:underline">
                Clear filters
              </button>
            </div>
          )}
        </StaggerList>
      </Card>
    </BlurFade>
  );
}
