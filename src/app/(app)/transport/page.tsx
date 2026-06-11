"use client";

import Link from "next/link";
import { ArrowRight, Navigation, MapPin, Clock } from "lucide-react";
import { Card, MapPlaceholder, PageHeader, SectionHeader, StatusBadge, UrgencyBadge } from "@/components/ui";
import { BlurFade, MotionCard, StaggerItem, StaggerList } from "@/components/motion";
import { SpeciesIcon } from "@/components/SpeciesIcon";
import { transportJobs, type TransportJob, type TransportStatus } from "@/lib/data";

const COLUMNS: { title: string; statuses: TransportStatus[]; hint: string }[] = [
  { title: "Open",              statuses: ["Open"],                                       hint: "Needs a volunteer" },
  { title: "Offered / Accepted",statuses: ["Offered", "Accepted"],                       hint: "Awaiting pickup" },
  { title: "Active",            statuses: ["En Route to Pickup","Picked Up","En Route to Center"], hint: "Animal moving now" },
  { title: "Delivered today",   statuses: ["Delivered"],                                  hint: "Completed" },
];

function JobCard({ job }: { job: TransportJob }) {
  return (
    <MotionCard urgent={job.status === "Open" && job.urgency === "High"} className="p-4">
      <div className="flex items-start gap-3 mb-3">
        <SpeciesIcon species={job.animal.split(" ")[0] + " " + job.animal.split(" ")[1]} size="sm" />
        <div className="min-w-0 flex-1">
          <p className="text-sm font-semibold text-charcoal leading-tight">{job.animal.split("(")[0].trim()}</p>
          <StatusBadge label={job.status} />
        </div>
      </div>

      {/* Route */}
      <div className="space-y-1 text-xs text-ink-soft bg-cream/60 rounded-lg p-2.5 mb-3">
        <div className="flex items-center gap-2">
          <span className="size-1.5 rounded-full bg-moss shrink-0" />
          <span className="truncate">{job.pickup}</span>
        </div>
        <div className="ml-[2.5px] h-3 border-l border-dashed border-sand" />
        <div className="flex items-center gap-2">
          <span className="size-1.5 rounded-full bg-forest shrink-0" />
          <span className="truncate">{job.dropoff}</span>
        </div>
      </div>

      <div className="flex items-center justify-between text-xs">
        <UrgencyBadge urgency={job.urgency} />
        <span className="flex items-center gap-1 text-ink-soft">
          <Clock size={10} />
          {job.window}
        </span>
      </div>

      {job.volunteer && (
        <p className="mt-2 text-xs text-ink-soft border-t border-sand/50 pt-2">
          <span className="text-charcoal font-medium">Volunteer:</span> {job.volunteer}
        </p>
      )}

      <div className="mt-3 flex gap-2">
        {job.status === "Open" && (
          <button className="flex-1 rounded-lg bg-forest px-3 py-1.5 text-xs font-medium text-white hover:bg-forest-deep transition-colors">
            Offer to volunteers
          </button>
        )}
        {job.rescueRef && (
          <Link href={`/inbox/${job.rescueRef}`} className="flex items-center gap-1 text-xs font-medium text-moss hover:text-forest transition-colors">
            View request <ArrowRight size={10} />
          </Link>
        )}
      </div>
    </MotionCard>
  );
}

export default function TransportBoard() {
  return (
    <BlurFade>
      <PageHeader
        title="Transport"
        subtitle="Rescue dispatch — open jobs, offers, and animals en route"
        action={
          <div className="flex items-center gap-1.5 rounded-full border border-sand/80 bg-white px-3 py-1.5 text-xs text-ink-soft shadow-sm">
            <Navigation size={11} className="text-moss" />
            2 active routes
          </div>
        }
      />

      <MapPlaceholder
        label="Jess Comeaux inbound from Ponchatoula · ETA 14 min"
        className="mb-6 h-36"
      />

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {COLUMNS.map((col) => {
          const jobs = transportJobs.filter((j) => col.statuses.includes(j.status));
          return (
            <div key={col.title}>
              <SectionHeader>
                <span className="flex items-center gap-2">
                  {col.title}
                  <span className="rounded-full bg-sand/60 px-2 py-0.5 text-[10px] font-semibold text-ink-soft">
                    {jobs.length}
                  </span>
                </span>
              </SectionHeader>
              <StaggerList className="space-y-3">
                {jobs.map((j) => (
                  <StaggerItem key={j.id}>
                    <JobCard job={j} />
                  </StaggerItem>
                ))}
                {jobs.length === 0 && (
                  <div className="rounded-xl border border-dashed border-sand p-6 text-center text-xs text-ink-soft">
                    {col.hint}
                  </div>
                )}
              </StaggerList>
            </div>
          );
        })}
      </div>
    </BlurFade>
  );
}
