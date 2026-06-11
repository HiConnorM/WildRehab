"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { ChevronLeft, Calendar, Layers, Weight, MapPin, Clock } from "lucide-react";
import PatientTabs from "@/components/PatientTabs";
import { Card, StatusBadge } from "@/components/ui";
import { BlurFade } from "@/components/motion";
import { SpeciesIcon } from "@/components/SpeciesIcon";
import { getPatient, tasksForPatient } from "@/lib/data";

export default function PatientProfile() {
  const { id } = useParams<{ id: string }>();
  const patient = getPatient(id);
  if (!patient) return null;

  const tasks = tasksForPatient(patient.id);

  const facts = [
    { icon: Calendar, label: "Age",      value: patient.ageClass },
    { icon: Layers,   label: "Sex",      value: patient.sex },
    { icon: Calendar, label: "Admitted", value: patient.intakeDate },
    { icon: Layers,   label: "Reason",   value: patient.intakeReason },
    { icon: Weight,   label: "Weight",   value: patient.currentWeight },
    { icon: MapPin,   label: "Enclosure",value: patient.enclosure },
  ];

  return (
    <BlurFade>
      <Link href="/patients" className="mb-4 inline-flex items-center gap-1 text-sm font-medium text-ink-soft hover:text-forest transition-colors">
        <ChevronLeft size={14} /> Patients
      </Link>

      {/* Patient header card */}
      <Card className="mb-6 overflow-hidden">
        {/* Subtle gradient top bar */}
        <div className="h-1 w-full bg-gradient-to-r from-forest via-moss to-sage" />
        <div className="p-5">
          <div className="flex flex-wrap items-start gap-5">
            <SpeciesIcon species={patient.species} size="lg" />
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2.5">
                <h1 className="text-2xl font-semibold tracking-tight text-forest">{patient.species}</h1>
                <StatusBadge label={patient.status} />
              </div>
              <p className="mt-0.5 text-sm text-ink-soft">
                Case <span className="font-medium text-charcoal">#{patient.caseNumber}</span>
                {" · "}
                <em>{patient.scientificName}</em>
                {" · "}day {patient.daysInCare} in care
                {patient.finder && ` · finder: ${patient.finder}`}
              </p>

              {/* Fact grid */}
              <div className="mt-4 grid grid-cols-2 gap-x-6 gap-y-3 sm:grid-cols-3">
                {facts.map((f) => (
                  <div key={f.label}>
                    <p className="text-[10px] font-semibold tracking-widest text-ink-soft uppercase">{f.label}</p>
                    <p className="mt-0.5 text-sm font-medium text-charcoal">{f.value}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Next task chip */}
            {patient.nextTask !== "—" && (
              <div className="rounded-xl border border-amber/30 bg-amber-light px-4 py-3 shadow-sm">
                <p className="flex items-center gap-1.5 text-[10px] font-semibold tracking-widest text-amber uppercase">
                  <Clock size={10} /> Next task
                </p>
                <p className="mt-0.5 text-sm font-semibold text-charcoal">{patient.nextTask}</p>
              </div>
            )}
          </div>
        </div>
      </Card>

      <PatientTabs patient={patient} tasks={tasks} />
    </BlurFade>
  );
}
