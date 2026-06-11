"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search, LayoutDashboard, LifeBuoy, PawPrint, ListChecks,
  Truck, Users, FileBarChart, BarChart3, Leaf, ShieldCheck,
  Settings, Plus, X,
} from "lucide-react";
import { patients, rescueRequests, people } from "@/lib/data";
import { cn } from "@/lib/utils";

// ─── Result types ────────────────────────────────────────────────────────────

interface Result {
  id: string;
  group: string;
  label: string;
  sub?: string;
  href: string;
  icon: React.ElementType;
}

// ─── Static pages ─────────────────────────────────────────────────────────────

const PAGES: Result[] = [
  { id: "p-dash",        group: "Pages", label: "Dashboard",     href: "/",            icon: LayoutDashboard },
  { id: "p-inbox",       group: "Pages", label: "Rescue Inbox",  href: "/inbox",       icon: LifeBuoy },
  { id: "p-patients",    group: "Pages", label: "Patients",      href: "/patients",    icon: PawPrint },
  { id: "p-tasks",       group: "Pages", label: "Care Tasks",    href: "/tasks",       icon: ListChecks },
  { id: "p-transport",   group: "Pages", label: "Transport",     href: "/transport",   icon: Truck },
  { id: "p-people",      group: "Pages", label: "People",        href: "/people",      icon: Users },
  { id: "p-reports",     group: "Pages", label: "Reports",       href: "/reports",     icon: FileBarChart },
  { id: "p-analytics",   group: "Pages", label: "Analytics",     href: "/analytics",   icon: BarChart3 },
  { id: "p-impact",      group: "Pages", label: "Impact",        href: "/impact",      icon: Leaf },
  { id: "p-datahealth",  group: "Pages", label: "Data Health",   href: "/data-health", icon: ShieldCheck },
  { id: "p-settings",    group: "Pages", label: "Settings",      href: "/settings",    icon: Settings },
];

const ACTIONS: Result[] = [
  { id: "a-admit",    group: "Actions", label: "Admit Patient",    sub: "Open admit wizard",       href: "/admit",   icon: Plus },
  { id: "a-people",   group: "Actions", label: "Add Person",        sub: "Add to People CRM",       href: "/people",  icon: Plus },
  { id: "a-rescue",   group: "Actions", label: "New Rescue Request",sub: "Log a manual intake",     href: "/inbox",   icon: Plus },
];

// ─── Build search index ───────────────────────────────────────────────────────

function buildIndex(): Result[] {
  const patientResults: Result[] = patients.map((p) => ({
    id: `pt-${p.id}`,
    group: "Patients",
    label: `${p.species} · Case ${p.caseNumber}`,
    sub: `${p.status} · ${p.enclosure}`,
    href: `/patients/${p.id}`,
    icon: PawPrint,
  }));

  const rescueResults: Result[] = rescueRequests.map((r) => ({
    id: `rr-${r.id}`,
    group: "Rescues",
    label: r.headline,
    sub: `${r.ref} · ${r.location} · ${r.status}`,
    href: `/inbox/${r.id}`,
    icon: LifeBuoy,
  }));

  const peopleResults: Result[] = people.map((p) => ({
    id: `per-${p.id}`,
    group: "People",
    label: `${p.firstName} ${p.lastName}`,
    sub: p.roles.join(", "),
    href: `/people/${p.id}`,
    icon: Users,
  }));

  return [...ACTIONS, ...patientResults, ...rescueResults, ...peopleResults, ...PAGES];
}

const ALL_RESULTS = buildIndex();

function filterResults(query: string): Result[] {
  if (!query.trim()) return [...ACTIONS, ...PAGES.slice(0, 5)];
  const q = query.toLowerCase();
  return ALL_RESULTS.filter(
    (r) =>
      r.label.toLowerCase().includes(q) ||
      r.sub?.toLowerCase().includes(q) ||
      r.group.toLowerCase().includes(q)
  ).slice(0, 12);
}

// ─── Component ────────────────────────────────────────────────────────────────

export default function CommandPalette() {
  const [open, setOpen]   = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  const results = filterResults(query);

  const close = useCallback(() => {
    setOpen(false);
    setQuery("");
    setActive(0);
  }, []);

  const navigate = useCallback((href: string) => {
    router.push(href);
    close();
  }, [router, close]);

  // Keyboard shortcut
  useEffect(() => {
    function handler(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setOpen((v) => !v);
      }
      if (e.key === "Escape") close();
    }
    document.addEventListener("keydown", handler);
    // Wire sidebar trigger button
    const btn = document.getElementById("cmd-k-trigger");
    btn?.addEventListener("click", () => setOpen(true));
    return () => {
      document.removeEventListener("keydown", handler);
      btn?.removeEventListener("click", () => setOpen(true));
    };
  }, [close]);

  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 60);
  }, [open]);

  // Arrow nav
  function handleKey(e: React.KeyboardEvent) {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((v) => Math.min(v + 1, results.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((v) => Math.max(v - 1, 0));
    } else if (e.key === "Enter" && results[active]) {
      navigate(results[active].href);
    }
  }

  // Group the visible results
  const grouped = results.reduce<Record<string, Result[]>>((acc, r) => {
    if (!acc[r.group]) acc[r.group] = [];
    acc[r.group].push(r);
    return acc;
  }, {});

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
            className="fixed inset-0 z-50 bg-charcoal/50 backdrop-blur-sm"
          />

          {/* Dialog */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -10 }}
            transition={{ type: "spring", stiffness: 500, damping: 40 }}
            className="fixed left-1/2 top-[18%] z-50 w-full max-w-lg -translate-x-1/2 overflow-hidden rounded-2xl border border-sand/60 bg-white shadow-[0_24px_60px_rgba(0,0,0,0.22)]"
            onKeyDown={handleKey}
          >
            {/* Search input */}
            <div className="flex items-center gap-3 border-b border-sand/60 px-4 py-3.5">
              <Search size={16} className="shrink-0 text-ink-soft" />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => { setQuery(e.target.value); setActive(0); }}
                placeholder="Search patients, rescues, people, pages..."
                className="flex-1 bg-transparent text-sm text-charcoal outline-none placeholder:text-ink-soft/60"
              />
              <button onClick={close} className="flex size-7 items-center justify-center rounded-lg border border-sand/70 text-ink-soft hover:bg-cream transition-colors">
                <X size={12} />
              </button>
            </div>

            {/* Results */}
            <div className="max-h-96 overflow-y-auto pb-2">
              {results.length === 0 ? (
                <p className="py-10 text-center text-sm text-ink-soft">No results for &ldquo;{query}&rdquo;</p>
              ) : (
                Object.entries(grouped).map(([group, items]) => {
                  return (
                    <div key={group}>
                      <p className="px-4 pb-1 pt-3 text-[10px] font-semibold tracking-widest text-ink-soft uppercase">
                        {group}
                      </p>
                      {items.map((r) => {
                        const globalIdx = results.indexOf(r);
                        const Icon = r.icon;
                        return (
                          <button
                            key={r.id}
                            onClick={() => navigate(r.href)}
                            onMouseEnter={() => setActive(globalIdx)}
                            className={cn(
                              "flex w-full items-center gap-3 px-4 py-2.5 text-left transition-colors",
                              globalIdx === active ? "bg-sage-light" : "hover:bg-cream/60"
                            )}
                          >
                            <div className={cn(
                              "flex size-7 shrink-0 items-center justify-center rounded-lg transition-colors",
                              globalIdx === active ? "bg-forest text-white" : "bg-sand/40 text-ink-soft"
                            )}>
                              <Icon size={13} strokeWidth={1.75} />
                            </div>
                            <div className="min-w-0 flex-1">
                              <p className="truncate text-sm font-medium text-charcoal">{r.label}</p>
                              {r.sub && <p className="truncate text-xs text-ink-soft">{r.sub}</p>}
                            </div>
                            {globalIdx === active && (
                              <kbd className="shrink-0 rounded bg-sand/60 px-1.5 py-0.5 text-[10px] font-medium text-ink-soft">
                                Enter
                              </kbd>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  );
                })
              )}
            </div>

            {/* Footer hint */}
            <div className="flex items-center gap-4 border-t border-sand/60 px-4 py-2 text-[10px] text-ink-soft">
              <span><kbd className="mr-1 rounded bg-sand/60 px-1 py-0.5 font-mono">↑↓</kbd>navigate</span>
              <span><kbd className="mr-1 rounded bg-sand/60 px-1 py-0.5 font-mono">↵</kbd>open</span>
              <span><kbd className="mr-1 rounded bg-sand/60 px-1 py-0.5 font-mono">Esc</kbd>close</span>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
