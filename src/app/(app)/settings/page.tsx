"use client";

import { useState } from "react";
import {
  Building2, Users, Stethoscope, Shield, Lock, Leaf,
  Tag, MapPin, ClipboardList, Pill, BookOpen, Globe,
  MessageSquare, Bell, Share2, Code2, RefreshCw, Sparkles,
  CreditCard, Puzzle, ChevronRight, Check, AlertTriangle,
} from "lucide-react";
import { Card, SectionHeader } from "@/components/ui";
import { BlurFade } from "@/components/motion";
import { orgSettings } from "@/lib/data";
import { cn } from "@/lib/utils";

// ─── Settings nav items ───────────────────────────────────────────────────────

const SETTINGS_NAV = [
  { id: "org",         label: "Organization",          icon: Building2,    built: true },
  { id: "team",        label: "Team & Roles",           icon: Users,        built: true },
  { id: "vets",        label: "Veterinarians",          icon: Stethoscope,  built: true },
  { id: "security",    label: "Security",               icon: Shield,       built: false },
  { id: "privacy",     label: "Privacy",                icon: Lock,         built: false },
  { id: "species",     label: "Species & Classifications", icon: Leaf,       built: false },
  { id: "tags",        label: "Tags",                   icon: Tag,          built: false },
  { id: "locations",   label: "Locations & Enclosures", icon: MapPin,       built: false },
  { id: "protocols",   label: "Care Protocols",         icon: ClipboardList, built: false },
  { id: "formulary",   label: "Prescription Formulary", icon: Pill,         built: false },
  { id: "cookbook",    label: "Nutrition Cookbook",     icon: BookOpen,     built: false },
  { id: "intake",      label: "Public Intake",          icon: Globe,        built: false },
  { id: "messaging",   label: "Messaging",              icon: MessageSquare, built: false },
  { id: "notifs",      label: "Notifications",          icon: Bell,         built: false },
  { id: "sharing",     label: "Data Sharing",           icon: Share2,       built: false },
  { id: "api",         label: "API",                    icon: Code2,        built: false },
  { id: "wrmd",        label: "WRMD Sync",              icon: RefreshCw,    built: false },
  { id: "ai",          label: "AI Settings",            icon: Sparkles,     built: true },
  { id: "billing",     label: "Billing",                icon: CreditCard,   built: false },
  { id: "extensions",  label: "Extensions",             icon: Puzzle,       built: false },
] as const;

type SettingId = (typeof SETTINGS_NAV)[number]["id"];

// ─── Role badge ───────────────────────────────────────────────────────────────

const roleTone: Record<string, string> = {
  Owner:     "bg-forest text-white",
  Admin:     "bg-[#EAF1F8] text-[#3B6FA0]",
  Staff:     "bg-sage-light text-moss",
  Volunteer: "bg-[#EBF2E7] text-[#3E6B2C]",
  Vet:       "bg-rust-light text-rust",
};

// ─── Toggle component ─────────────────────────────────────────────────────────

function Toggle({ defaultOn = false, label, sub }: { defaultOn?: boolean; label: string; sub?: string }) {
  const [on, setOn] = useState(defaultOn);
  return (
    <div className="flex items-center justify-between gap-4 py-3.5 border-b border-sand/50 last:border-0">
      <div>
        <p className="text-sm font-medium text-charcoal">{label}</p>
        {sub && <p className="text-xs text-ink-soft mt-0.5">{sub}</p>}
      </div>
      <button
        onClick={() => setOn((v) => !v)}
        className={cn(
          "relative h-6 w-11 shrink-0 rounded-full transition-colors duration-200",
          on ? "bg-forest" : "bg-sand"
        )}
      >
        <span className={cn(
          "absolute top-0.5 left-0.5 size-5 rounded-full bg-white shadow-sm transition-transform duration-200",
          on ? "translate-x-5" : "translate-x-0"
        )} />
      </button>
    </div>
  );
}

// ─── Panel: Organization ─────────────────────────────────────────────────────

function OrgPanel() {
  const [saved, setSaved] = useState(false);

  return (
    <div className="space-y-6">
      <div>
        <SectionHeader>Organization profile</SectionHeader>
        <Card className="p-5 space-y-4">
          <div className="flex items-center gap-4">
            <div className="flex size-16 shrink-0 items-center justify-center rounded-2xl bg-sage-light text-2xl font-bold text-moss">
              GW
            </div>
            <div>
              <p className="font-semibold text-charcoal">{orgSettings.name}</p>
              <button className="mt-1 text-xs font-medium text-moss hover:underline">Change logo</button>
            </div>
          </div>
          <div>
            <label className="label-xs">Organization name</label>
            <input defaultValue={orgSettings.name} className="input-field mt-1" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="label-xs">Federal permit #</label>
              <input defaultValue={orgSettings.federalPermit} className="input-field mt-1" />
            </div>
            <div>
              <label className="label-xs">State permit #</label>
              <input defaultValue={orgSettings.statePermit} className="input-field mt-1" />
            </div>
          </div>
          <div>
            <label className="label-xs">Address</label>
            <input defaultValue={orgSettings.address} className="input-field mt-1" />
          </div>
          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="label-xs">City</label>
              <input defaultValue={orgSettings.city} className="input-field mt-1" />
            </div>
            <div>
              <label className="label-xs">State</label>
              <input defaultValue={orgSettings.state} className="input-field mt-1" />
            </div>
            <div>
              <label className="label-xs">ZIP</label>
              <input defaultValue={orgSettings.zip} className="input-field mt-1" />
            </div>
          </div>
          <button
            onClick={() => { setSaved(true); setTimeout(() => setSaved(false), 2000); }}
            className="flex items-center gap-2 rounded-xl bg-forest px-4 py-2.5 text-sm font-semibold text-white hover:bg-forest-deep transition-colors"
          >
            {saved ? <><Check size={14} /> Saved</> : "Save changes"}
          </button>
        </Card>
      </div>
      <div>
        <SectionHeader>Contact details</SectionHeader>
        <Card className="p-5 space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="label-xs">Contact name</label>
              <input defaultValue="Connor Morgan" className="input-field mt-1" />
            </div>
            <div>
              <label className="label-xs">Email</label>
              <input type="email" defaultValue={orgSettings.email} className="input-field mt-1" />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="label-xs">Phone</label>
              <input defaultValue={orgSettings.phone} className="input-field mt-1" />
            </div>
            <div>
              <label className="label-xs">Website</label>
              <input defaultValue={orgSettings.website} className="input-field mt-1" />
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}

// ─── Panel: Team ─────────────────────────────────────────────────────────────

function TeamPanel() {
  return (
    <div>
      <div className="mb-4 flex items-center justify-between">
        <SectionHeader className="mb-0">Team members</SectionHeader>
        <button className="rounded-xl bg-forest px-3.5 py-2 text-xs font-semibold text-white hover:bg-forest-deep transition-colors">
          + Invite
        </button>
      </div>
      <Card>
        {orgSettings.team.map((member) => (
          <div key={member.id} className="flex items-center gap-4 border-b border-sand/50 px-4 py-4 last:border-0">
            <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-sage-light text-sm font-bold text-moss">
              {member.name.split(" ").map((n) => n[0]).join("").slice(0, 2)}
            </div>
            <div className="min-w-0 flex-1">
              <p className="font-semibold text-charcoal">{member.name}</p>
              <p className="text-xs text-ink-soft">{member.email} · last active {member.lastActive}</p>
            </div>
            <span className={cn("rounded-full px-2.5 py-0.5 text-xs font-semibold shrink-0", roleTone[member.role] ?? "bg-sand/60 text-ink-soft")}>
              {member.role}
            </span>
            <button className="shrink-0 text-xs font-medium text-ink-soft hover:text-forest transition-colors">Edit</button>
          </div>
        ))}
      </Card>
      <div className="mt-4 rounded-xl border border-sand/60 bg-cream/60 p-4">
        <p className="text-xs font-semibold text-charcoal mb-2">Role permissions summary</p>
        <div className="space-y-1 text-xs text-ink-soft">
          <p><span className="font-semibold text-charcoal">Owner</span> — full access, billing, delete</p>
          <p><span className="font-semibold text-charcoal">Admin</span> — all records, settings, reports</p>
          <p><span className="font-semibold text-charcoal">Staff</span> — patients, tasks, inbox; no settings</p>
          <p><span className="font-semibold text-charcoal">Volunteer</span> — assigned tasks and transports only</p>
          <p><span className="font-semibold text-charcoal">Vet</span> — read all, write medication orders</p>
        </div>
      </div>
    </div>
  );
}

// ─── Panel: Veterinarians ─────────────────────────────────────────────────────

function VetsPanel() {
  return (
    <div>
      <div className="mb-4 flex items-center justify-between">
        <SectionHeader className="mb-0">Consulting veterinarians</SectionHeader>
        <button className="rounded-xl bg-forest px-3.5 py-2 text-xs font-semibold text-white hover:bg-forest-deep transition-colors">
          + Add Vet
        </button>
      </div>
      <Card>
        {orgSettings.veterinarians.map((v) => (
          <div key={v.name} className="flex items-start gap-4 border-b border-sand/50 px-4 py-4 last:border-0">
            <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-rust-light text-sm font-bold text-rust">
              {v.name.split(" ").at(-1)?.[0] ?? "V"}
            </div>
            <div className="min-w-0 flex-1">
              <p className="font-semibold text-charcoal">{v.name}</p>
              <p className="text-sm text-ink-soft">{v.clinic} · {v.phone}</p>
              <div className="mt-1.5 flex flex-wrap gap-1">
                {v.specialties.map((s) => (
                  <span key={s} className="rounded-full bg-rust-light px-2 py-0.5 text-[10px] font-semibold text-rust">{s}</span>
                ))}
              </div>
            </div>
            <button className="shrink-0 text-xs font-medium text-ink-soft hover:text-forest transition-colors">Edit</button>
          </div>
        ))}
      </Card>
    </div>
  );
}

// ─── Panel: AI Settings ──────────────────────────────────────────────────────

function AIPanel() {
  return (
    <div>
      <SectionHeader>AI assistant settings</SectionHeader>
      <div className="mb-4 flex items-start gap-3 rounded-xl border border-amber/30 bg-amber-light px-4 py-3 text-sm text-[#8a6420]">
        <AlertTriangle size={15} className="mt-0.5 shrink-0" />
        <p>
          WildRehab&apos;s AI assists with <strong>administrative tasks only</strong> — summaries, drafts, and field cleanup.
          It does not provide medical advice, diagnoses, or treatment recommendations. All clinical decisions require a licensed veterinarian.
        </p>
      </div>
      <Card className="px-5 py-2">
        <Toggle defaultOn label="Intake summary" sub="Auto-generate an AI summary when a new rescue request is submitted." />
        <Toggle defaultOn label="Suggested reply drafts" sub="Suggest a finder-safe response for each new rescue request." />
        <Toggle defaultOn label="Donor-safe story drafts" sub="Auto-draft a public-facing story when a patient is released." />
        <Toggle label="Field cleanup suggestions" sub="Flag notes with unclear species names or missing fields." />
        <Toggle label="Report summaries" sub="Add a plain-language summary paragraph to generated reports." />
        <Toggle label="Duplicate person detection" sub="Automatically flag potential duplicate people records." />
      </Card>
      <div className="mt-4 rounded-xl border border-sand/60 bg-cream/60 p-4 text-xs text-ink-soft space-y-1.5">
        <p className="font-semibold text-charcoal text-sm">Data handling</p>
        <p>Patient records sent to AI are never stored by the model provider beyond the request window.</p>
        <p>AI features use Anthropic Claude. No data is used to train external models.</p>
        <p>All AI output is clearly labeled and requires human review before any action is taken.</p>
      </div>
    </div>
  );
}

// ─── Coming soon stub ─────────────────────────────────────────────────────────

function ComingSoon({ label }: { label: string }) {
  return (
    <div className="flex flex-col items-center gap-3 py-16 text-center">
      <div className="flex size-12 items-center justify-center rounded-full border-2 border-dashed border-sand">
        <ChevronRight size={18} className="text-sand" />
      </div>
      <p className="font-semibold text-forest">{label}</p>
      <p className="text-sm text-ink-soft max-w-xs">
        This settings section will be available in Phase 1 when the full backend is live.
      </p>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function SettingsPage() {
  const [active, setActive] = useState<SettingId>("org");

  const currentItem = SETTINGS_NAV.find((n) => n.id === active)!;

  return (
    <BlurFade>
      <div className="mb-6">
        <h1 className="text-2xl font-semibold tracking-tight text-forest">Settings</h1>
        <p className="mt-1 text-sm text-ink-soft">Manage your organization, team, and integrations.</p>
      </div>

      <div className="flex gap-6">
        {/* Nav */}
        <aside className="w-52 shrink-0 space-y-0.5">
          {SETTINGS_NAV.map(({ id, label, icon: Icon, built }) => (
            <button
              key={id}
              onClick={() => setActive(id)}
              className={cn(
                "flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-left text-sm font-medium transition-colors",
                active === id
                  ? "bg-forest text-white"
                  : "text-ink-soft hover:bg-sage-light hover:text-forest"
              )}
            >
              <Icon size={14} strokeWidth={1.75} />
              <span className="flex-1 truncate">{label}</span>
              {!built && (
                <span className="shrink-0 rounded-full bg-white/10 px-1.5 text-[9px] font-semibold uppercase text-current opacity-50">
                  P1
                </span>
              )}
            </button>
          ))}
        </aside>

        {/* Content */}
        <div className="flex-1 min-w-0">
          {active === "org"  && <OrgPanel />}
          {active === "team" && <TeamPanel />}
          {active === "vets" && <VetsPanel />}
          {active === "ai"   && <AIPanel />}
          {!["org", "team", "vets", "ai"].includes(active) && (
            <Card>
              <ComingSoon label={currentItem.label} />
            </Card>
          )}
        </div>
      </div>
    </BlurFade>
  );
}
