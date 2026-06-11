"use client";

import Link from "next/link";
import { useParams, notFound } from "next/navigation";
import { ChevronLeft, Camera, MapPin, CheckCircle2, XCircle } from "lucide-react";
import { AiBadge, Badge, Card, SectionHeader, StatusBadge, UrgencyBadge } from "@/components/ui";
import { BlurFade, MotionCard, StaggerItem, StaggerList } from "@/components/motion";
import { SpeciesIcon } from "@/components/SpeciesIcon";
import { MapPlaceholder } from "@/components/ui";
import { getRescueRequest } from "@/lib/data";

export default function RescueDetail() {
  const { id } = useParams<{ id: string }>();
  const r = getRescueRequest(id);
  if (!r) return null;

  return (
    <BlurFade>
      <Link href="/inbox" className="mb-4 inline-flex items-center gap-1 text-sm font-medium text-ink-soft hover:text-forest transition-colors">
        <ChevronLeft size={14} /> Rescue Inbox
      </Link>

      {/* Header */}
      <div className="mb-6 flex flex-wrap items-start justify-between gap-4">
        <div className="flex items-center gap-4">
          <SpeciesIcon species={r.species} size="lg" />
          <div>
            <h1 className="text-2xl font-semibold tracking-tight text-charcoal">{r.headline}</h1>
            <p className="mt-0.5 text-sm text-ink-soft">{r.ref} · {r.species} · submitted {r.submittedAgo}</p>
            <div className="mt-2 flex flex-wrap gap-2">
              <UrgencyBadge urgency={r.urgency} />
              <StatusBadge label={r.status} />
            </div>
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link href={`/inbox/${r.id}/convert`} className="rounded-lg bg-forest px-4 py-2 text-sm font-medium text-white hover:bg-forest-deep transition-colors shadow-sm">
            Admit as patient
          </Link>
          <Link href="/transport" className="rounded-lg border border-sand/80 bg-white px-4 py-2 text-sm font-medium text-forest hover:bg-sage-light transition-colors">
            Assign transport
          </Link>
          <Link href="/inbox" className="rounded-lg border border-rust/25 bg-white px-4 py-2 text-sm font-medium text-rust hover:bg-rust-light transition-colors">
            Close
          </Link>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-5">
        {/* Main */}
        <div className="space-y-5 lg:col-span-3">
          {/* AI triage summary */}
          <Card className="border-l-4 border-l-moss p-4">
            <div className="mb-2.5 flex items-center justify-between">
              <SectionHeader className="mb-0">Triage summary</SectionHeader>
              <AiBadge />
            </div>
            <p className="text-sm leading-relaxed text-charcoal">{r.aiSummary}</p>
          </Card>

          {/* Finder's report */}
          <div>
            <SectionHeader>What the finder reported</SectionHeader>
            <Card className="p-4">
              <blockquote className="text-sm leading-relaxed text-charcoal/85 italic border-l-2 border-sand pl-3">
                &ldquo;{r.description}&rdquo;
              </blockquote>
              <div className="mt-3 flex gap-2 flex-wrap">
                {Array.from({ length: r.photoCount }).map((_, i) => (
                  <div key={i} className="flex size-20 items-center justify-center rounded-lg bg-sage-light border border-sand/50">
                    <Camera size={20} className="text-moss/50" />
                  </div>
                ))}
                <button className="flex size-20 items-center justify-center rounded-lg border border-dashed border-sand text-xs text-ink-soft hover:border-moss hover:text-moss transition-colors">
                  Request more
                </button>
              </div>
            </Card>
          </div>

          {/* Condition flags */}
          <div>
            <SectionHeader>Condition flags</SectionHeader>
            <Card className="flex flex-wrap gap-2 p-4">
              {r.flags.map((f) => (
                <span key={f.label} className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-medium ${
                  f.value
                    ? "bg-sage-light text-forest"
                    : "bg-sand/40 text-ink-soft/60"
                }`}>
                  {f.value
                    ? <CheckCircle2 size={13} className="text-moss" />
                    : <XCircle size={13} />}
                  {f.label}
                </span>
              ))}
            </Card>
          </div>

          {/* Conversation */}
          <div>
            <SectionHeader>Finder conversation</SectionHeader>
            <Card className="p-4 space-y-3">
              <div className="max-w-sm rounded-2xl rounded-tl-sm bg-cream px-4 py-2.5 text-sm">
                <p className="mb-1 text-[11px] font-semibold text-ink-soft">{r.finder.name} · via rescue form</p>
                {r.description.slice(0, 80)}…
              </div>
              <div className="ml-auto max-w-sm rounded-2xl rounded-tr-sm bg-sage-light px-4 py-2.5 text-sm">
                <p className="mb-1 text-[11px] font-semibold text-moss">Auto-reply · on submit</p>
                Thank you — your request was received ({r.ref}). Keep the animal warm, dark, and quiet. Do not offer food or water.
              </div>

              {/* AI suggested reply */}
              <div className="rounded-xl border border-moss/20 bg-forest/[0.03] p-3.5">
                <div className="mb-2 flex items-center justify-between">
                  <p className="text-xs font-semibold text-forest">Suggested response</p>
                  <AiBadge />
                </div>
                <p className="text-sm leading-relaxed text-charcoal">{r.suggestedResponse}</p>
                <div className="mt-3 flex gap-2">
                  <button className="rounded-md bg-forest px-3.5 py-1.5 text-xs font-medium text-white hover:bg-forest-deep transition-colors">
                    Approve &amp; send SMS
                  </button>
                  <button className="rounded-md border border-sand/80 bg-white px-3.5 py-1.5 text-xs font-medium text-forest hover:bg-sage-light transition-colors">
                    Edit first
                  </button>
                </div>
              </div>
            </Card>
          </div>
        </div>

        {/* Right rail */}
        <div className="space-y-5 lg:col-span-2">
          <div>
            <SectionHeader>Location</SectionHeader>
            <MapPlaceholder label={`${r.location} · ${r.distanceMiles} mi`} className="h-44" />
          </div>

          <div>
            <SectionHeader>Finder</SectionHeader>
            <Card className="p-4">
              <div className="flex items-center gap-3">
                <span className="flex size-10 items-center justify-center rounded-full bg-sage-light text-sm font-bold text-forest">
                  {r.finder.name.split(" ").map((n) => n[0]).join("")}
                </span>
                <div>
                  <p className="font-semibold text-charcoal">{r.finder.name}</p>
                  <p className="text-sm text-ink-soft">{r.finder.phone}</p>
                  <Badge variant="success" className="mt-1">SMS consent</Badge>
                </div>
              </div>
            </Card>
          </div>

          <div>
            <SectionHeader>Duplicate check</SectionHeader>
            <Card className="flex items-start gap-2.5 p-4 text-sm">
              <CheckCircle2 size={15} className="mt-0.5 shrink-0 text-moss" />
              <p className="text-ink-soft">
                <span className="font-medium text-charcoal">No likely duplicates.</span>{" "}
                No similar species reported within 5 miles in the last 24 hours.
              </p>
            </Card>
          </div>

          <div>
            <SectionHeader>Internal notes</SectionHeader>
            <Card className="p-4">
              <p className="text-sm text-charcoal/80">
                <span className="font-semibold text-forest">Dana R.</span> — Cat attack protocol: needs antibiotics today. Jess already heading toward Ponchatoula, may be able to chain trips.
              </p>
              <input
                className="mt-3 w-full rounded-lg border border-sand/80 bg-cream px-3 py-2 text-sm placeholder:text-ink-soft/50 focus:border-moss focus:outline-none transition-colors"
                placeholder="Add an internal note…"
              />
            </Card>
          </div>
        </div>
      </div>
    </BlurFade>
  );
}
