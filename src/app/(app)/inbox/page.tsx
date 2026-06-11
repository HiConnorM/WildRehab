"use client";

import Link from "next/link";
import { useState } from "react";
import { Camera, ArrowRight, MapPin } from "lucide-react";
import { AiBadge, Badge, Card, PageHeader, StatusBadge, UrgencyBadge } from "@/components/ui";
import { BlurFade, MotionCard, StaggerItem, StaggerList } from "@/components/motion";
import { SpeciesIcon } from "@/components/SpeciesIcon";
import { rescueRequests } from "@/lib/data";

const filters = ["All", "New", "Needs Response", "Transport Needed", "Waiting on Finder", "Incoming", "Referred"] as const;

export default function RescueInbox() {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");

  const visible = rescueRequests.filter((r) => {
    if (filter === "All") return true;
    if (filter === "Transport Needed") return r.status === "Transport Needed" || r.status === "Transport Assigned";
    return r.status === filter;
  });

  return (
    <BlurFade>
      <PageHeader
        title="Rescue Inbox"
        subtitle="Public rescue requests · triage, respond, dispatch, admit"
        action={
          <div className="flex items-center gap-1.5 rounded-full border border-sand/80 bg-white px-3 py-1.5 text-xs text-ink-soft shadow-sm">
            <span className="size-1.5 rounded-full bg-moss glow-dot" />
            Live · updates in real time
          </div>
        }
      />

      {/* Filter pills */}
      <div className="mb-5 flex flex-wrap gap-2">
        {filters.map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`rounded-full px-3.5 py-1.5 text-sm font-medium transition-all duration-150 ${
              filter === f
                ? "bg-forest text-white shadow-sm"
                : "border border-sand/80 bg-white text-ink-soft hover:border-sage hover:bg-sage-light hover:text-forest"
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      <StaggerList className="space-y-3">
        {visible.map((r) => (
          <StaggerItem key={r.id}>
            <MotionCard
              urgent={r.urgency === "High" && r.status === "New"}
              className="p-4"
            >
              <div className="flex gap-4">
                <Link href={`/inbox/${r.id}`}>
                  <SpeciesIcon species={r.species} size="lg" />
                </Link>
                <div className="min-w-0 flex-1">
                  {/* Title row */}
                  <div className="flex flex-wrap items-center gap-2">
                    <Link href={`/inbox/${r.id}`} className="font-semibold text-charcoal hover:text-forest">
                      {r.headline}
                    </Link>
                    <UrgencyBadge urgency={r.urgency} />
                    <StatusBadge label={r.status} />
                  </div>

                  {/* Meta */}
                  <div className="mt-1 flex flex-wrap items-center gap-3 text-xs text-ink-soft">
                    <span className="font-medium text-forest/70">{r.ref}</span>
                    <span className="flex items-center gap-1">
                      <MapPin size={11} />
                      {r.location}
                    </span>
                    <span>{r.distanceMiles} mi</span>
                    <span>{r.submittedAgo}</span>
                    <span className="flex items-center gap-1">
                      <Camera size={11} />
                      {r.photoCount} photos
                    </span>
                    <span>Finder: {r.finder.name}</span>
                  </div>

                  {/* AI summary */}
                  <div className="mt-2.5 flex items-start gap-2">
                    <AiBadge label="AI" />
                    <p className="line-clamp-2 text-sm text-ink-soft">{r.aiSummary}</p>
                  </div>

                  {/* Actions */}
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    <Link href={`/inbox/${r.id}`} className="rounded-md bg-forest px-3 py-1.5 text-xs font-medium text-white hover:bg-forest-deep transition-colors">
                      Review
                    </Link>
                    <Link href={`/inbox/${r.id}`} className="rounded-md border border-sand/80 bg-white px-3 py-1.5 text-xs font-medium text-forest hover:bg-sage-light transition-colors">
                      Message finder
                    </Link>
                    <Link href="/transport" className="rounded-md border border-sand/80 bg-white px-3 py-1.5 text-xs font-medium text-forest hover:bg-sage-light transition-colors">
                      Assign transport
                    </Link>
                    <Link href={`/inbox/${r.id}/convert`} className="rounded-md border border-sand/80 bg-white px-3 py-1.5 text-xs font-medium text-forest hover:bg-sage-light transition-colors">
                      Admit as patient
                    </Link>
                  </div>
                </div>
              </div>
            </MotionCard>
          </StaggerItem>
        ))}

        {visible.length === 0 && (
          <Card className="p-12 text-center">
            <div className="mx-auto mb-3 flex size-12 items-center justify-center rounded-full bg-sage-light">
              <LifeBuoy size={22} className="text-moss" />
            </div>
            <p className="font-semibold text-forest">Nothing here right now</p>
            <p className="mt-1 text-sm text-ink-soft">A quiet inbox is a good inbox.</p>
          </Card>
        )}
      </StaggerList>
    </BlurFade>
  );
}

function LifeBuoy({ size, className }: { size: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <circle cx="12" cy="12" r="10" /><circle cx="12" cy="12" r="4" />
      <line x1="4.93" y1="4.93" x2="9.17" y2="9.17" /><line x1="14.83" y1="14.83" x2="19.07" y2="19.07" />
      <line x1="14.83" y1="9.17" x2="19.07" y2="4.93" /><line x1="14.83" y1="9.17" x2="18.36" y2="5.64" />
      <line x1="4.93" y1="19.07" x2="9.17" y2="14.83" />
    </svg>
  );
}
