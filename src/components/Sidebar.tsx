"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import {
  LayoutDashboard, LifeBuoy, PawPrint, ListChecks,
  Truck, Leaf, Users, FileBarChart, Settings,
  Smartphone, BarChart3, ShieldCheck, Plus, Command,
} from "lucide-react";
import { cn } from "@/lib/utils";

const nav = [
  { href: "/",            label: "Dashboard",   icon: LayoutDashboard },
  { href: "/inbox",       label: "Rescue Inbox",icon: LifeBuoy,   badge: 3 },
  { href: "/patients",    label: "Patients",    icon: PawPrint },
  { href: "/tasks",       label: "Care Tasks",  icon: ListChecks, badge: 4 },
  { href: "/transport",   label: "Transport",   icon: Truck,      badge: 2 },
  { href: "/people",      label: "People",      icon: Users },
  { href: "/reports",     label: "Reports",     icon: FileBarChart },
  { href: "/analytics",   label: "Analytics",   icon: BarChart3 },
  { href: "/impact",      label: "Impact",      icon: Leaf },
  { href: "/data-health", label: "Data Health", icon: ShieldCheck },
  { href: "/settings",    label: "Settings",    icon: Settings },
] as const;

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="sidebar-glass fixed inset-y-0 left-0 z-30 flex w-[220px] flex-col">
      {/* Logo */}
      <div className="px-4 pt-6 pb-4">
        <Link href="/" className="flex items-center gap-3">
          <div className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-moss/20 ring-1 ring-moss/30">
            <Leaf size={17} className="text-sage" />
          </div>
          <div>
            <p className="text-[15px] font-semibold leading-tight text-white">WildRehab</p>
            <p className="text-[11px] text-sage/70">Geaux Wild Rehab</p>
          </div>
        </Link>

        {/* Primary action */}
        <Link
          href="/admit"
          className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-moss/25 px-3 py-2.5 text-xs font-semibold text-sage ring-1 ring-moss/30 transition-colors hover:bg-moss/35"
        >
          <Plus size={13} strokeWidth={2.5} />
          Admit Patient
        </Link>
      </div>

      {/* ⌘K hint */}
      <div className="px-4 pb-2">
        <button
          id="cmd-k-trigger"
          className="flex w-full items-center gap-2 rounded-lg border border-white/8 bg-white/5 px-2.5 py-1.5 text-left text-xs text-sage/40 hover:bg-white/8 transition-colors"
        >
          <Command size={11} />
          <span className="flex-1">Quick search</span>
          <kbd className="rounded bg-white/10 px-1 py-0.5 text-[10px] text-sage/30">⌘K</kbd>
        </button>
      </div>

      {/* Main nav */}
      <nav className="flex-1 space-y-0.5 overflow-y-auto px-2.5">
        {nav.map((item) => {
          const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
          const Icon = item.icon;
          return (
            <Link key={item.href} href={item.href} className="relative block">
              {active && (
                <motion.span
                  layoutId="sidebar-active"
                  className="absolute inset-0 rounded-lg bg-forest"
                  transition={{ type: "spring", stiffness: 380, damping: 36 }}
                />
              )}
              <span className={cn(
                "relative flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                active ? "text-white" : "text-sage/70 hover:bg-white/5 hover:text-sage"
              )}>
                <Icon size={16} strokeWidth={active ? 2 : 1.75} />
                <span className="flex-1">{item.label}</span>
                {"badge" in item && item.badge && (
                  <span className="flex size-5 items-center justify-center rounded-full bg-rust text-[10px] font-bold text-white">
                    {item.badge}
                  </span>
                )}
              </span>
            </Link>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="p-2.5 pb-5 space-y-2">
        <Link
          href="/mobile"
          className="flex items-center gap-3 rounded-xl border border-moss/20 bg-white/5 px-3 py-2.5 text-sm transition-colors hover:bg-white/10"
        >
          <Smartphone size={15} className="text-sage/70" />
          <div className="min-w-0">
            <p className="text-[13px] font-medium text-white">Mobile preview</p>
            <p className="text-[11px] text-sage/50">Field app</p>
          </div>
        </Link>

        <div className="flex items-center gap-2.5 rounded-lg px-2.5 py-2">
          <div className="relative">
            <span className="flex size-8 items-center justify-center rounded-full bg-moss/30 text-xs font-bold text-sage">
              CM
            </span>
            <span className="absolute right-0 bottom-0 size-2.5 rounded-full border-2 border-[#172B22] bg-moss" />
          </div>
          <div className="min-w-0 flex-1 text-xs">
            <p className="font-medium text-white">Connor Morgan</p>
            <p className="text-sage/50">Owner</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
