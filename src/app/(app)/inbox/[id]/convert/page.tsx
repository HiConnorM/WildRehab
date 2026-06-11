"use client";

import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useState } from "react";
import { ChevronLeft, CheckCircle2, Loader2 } from "lucide-react";
import { Card } from "@/components/ui";
import { BlurFade } from "@/components/motion";
import { SpeciesIcon } from "@/components/SpeciesIcon";
import { getRescueRequest } from "@/lib/data";
import { cn } from "@/lib/utils";

const field = "w-full rounded-lg border border-sand/80 bg-white px-3 py-2.5 text-sm transition-colors focus:border-moss focus:outline-none focus:ring-2 focus:ring-moss/10";
const label = "mb-1.5 block text-[11px] font-semibold tracking-widest text-ink-soft uppercase";

export default function ConvertToPatient() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const r = getRescueRequest(id);
  if (!r) return null;

  function admit() {
    setLoading(true);
    setTimeout(() => router.push("/patients/p-0042"), 700);
  }

  return (
    <BlurFade className="mx-auto max-w-2xl">
      <Link href={`/inbox/${r.id}`} className="mb-5 inline-flex items-center gap-1 text-sm font-medium text-ink-soft hover:text-forest transition-colors">
        <ChevronLeft size={14} /> Back to {r.ref}
      </Link>

      <div className="mb-6 flex items-center gap-4">
        <SpeciesIcon species={r.species} size="lg" />
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-forest">Admit as patient</h1>
          <p className="mt-0.5 text-sm text-ink-soft">Converting {r.ref} — pre-filled from rescue request</p>
        </div>
      </div>

      <Card className="p-5 space-y-5">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <span className={label}>Species</span>
            <select className={field} defaultValue={r.species}>
              <option>{r.species}</option>
              <option>Fox Squirrel</option>
              <option>Flying Squirrel</option>
              <option>Unknown — needs ID</option>
            </select>
            <p className="mt-1 flex items-center gap-1 text-xs text-moss">
              <CheckCircle2 size={11} />
              AI-suggested from photos — confirm
            </p>
          </div>
          <div>
            <span className={label}>Intake reason</span>
            <select className={field} defaultValue={r.reason}>
              <option>{r.reason}</option>
              <option>Orphaned</option>
              <option>Vehicle strike</option>
              <option>Unknown injury</option>
            </select>
          </div>
          <div>
            <span className={label}>Age class</span>
            <select className={field} defaultValue="Juvenile">
              <option>Neonate</option>
              <option>Juvenile</option>
              <option>Subadult</option>
              <option>Adult</option>
            </select>
          </div>
          <div>
            <span className={label}>Sex</span>
            <select className={field} defaultValue="Unknown">
              <option>Unknown</option>
              <option>Female</option>
              <option>Male</option>
            </select>
          </div>
          <div>
            <span className={label}>Initial weight</span>
            <div className="flex gap-2">
              <input className={field} defaultValue="82" type="number" />
              <select className="w-20 rounded-lg border border-sand/80 bg-white px-2 py-2.5 text-sm focus:outline-none focus:border-moss">
                <option>g</option>
                <option>kg</option>
              </select>
            </div>
          </div>
          <div>
            <span className={label}>Enclosure</span>
            <select className={field} defaultValue="Nursery · Cage 4">
              <option>Nursery · Cage 4 (open)</option>
              <option>Nursery · Cage 5 (open)</option>
              <option>ICU · Incubator 1 (open)</option>
            </select>
          </div>
        </div>

        {/* Care plan selection */}
        <div>
          <span className={label}>Care plan template</span>
          <div className="space-y-2">
            <label className="flex cursor-pointer items-start gap-3 rounded-xl border-2 border-moss/50 bg-sage-light/30 p-4">
              <input type="radio" name="plan" defaultChecked className="mt-0.5 accent-[#1F3A2E]" />
              <div className="text-sm">
                <p className="font-semibold text-forest">Orphaned juvenile squirrel — cat attack protocol</p>
                <p className="mt-0.5 text-ink-soft">Formula q4h · Clavamox BID × 7 days · daily weight 8 AM · wound recheck q24h</p>
              </div>
            </label>
            <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-sand/80 p-4 hover:bg-cream/60 transition-colors">
              <input type="radio" name="plan" className="mt-0.5 accent-[#1F3A2E]" />
              <div className="text-sm">
                <p className="font-medium text-charcoal">Start blank — add tasks manually</p>
              </div>
            </label>
          </div>
        </div>

        {/* What gets created */}
        <div className="rounded-xl bg-sage-light/40 border border-sage/30 p-4">
          <p className="mb-3 text-sm font-semibold text-forest">When you admit, WildRehab creates:</p>
          <div className="grid grid-cols-2 gap-y-2 gap-x-4">
            {[
              "Patient record · Case #2026-0042",
              "Timeline carried over from " + r.ref,
              "6 formula feedings/day, scheduled",
              "Medication schedule (14 doses)",
              "Daily weight reminders",
              "Finder linked: " + r.finder.name,
              "Photos moved to patient gallery",
              "Reportable intake data for LDWF",
            ].map((item) => (
              <div key={item} className="flex items-center gap-2 text-sm text-charcoal/80">
                <CheckCircle2 size={13} className="shrink-0 text-moss" />
                {item}
              </div>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-end gap-3 border-t border-sand/60 pt-4">
          <Link href={`/inbox/${r.id}`} className="text-sm font-medium text-ink-soft hover:text-charcoal transition-colors">
            Cancel
          </Link>
          <button
            onClick={admit}
            disabled={loading}
            className={cn(
              "inline-flex items-center gap-2 rounded-lg bg-forest px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all",
              "hover:bg-forest-deep disabled:opacity-70",
              loading && "cursor-not-allowed"
            )}
          >
            {loading && <Loader2 size={14} className="animate-spin" />}
            {loading ? "Creating patient…" : "Admit patient"}
          </button>
        </div>
      </Card>
    </BlurFade>
  );
}
