"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { ChevronLeft, Phone, Mail, MapPin, Lock, Clock, MessageCircle, Heart, Leaf, Truck } from "lucide-react";
import { Card, SectionHeader } from "@/components/ui";
import { BlurFade } from "@/components/motion";
import { getPerson, type PersonRole } from "@/lib/data";
import { cn } from "@/lib/utils";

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

const channelIcon = { Phone: Phone, SMS: MessageCircle, Email: Mail, "In-person": MessageCircle };

export default function PersonProfile() {
  const { id } = useParams<{ id: string }>();
  const person = getPerson(id);
  if (!person) return (
    <div className="py-20 text-center text-sm text-ink-soft">
      Person not found. <Link href="/people" className="text-moss hover:underline">Back to People</Link>
    </div>
  );

  return (
    <BlurFade>
      <Link href="/people" className="mb-4 inline-flex items-center gap-1 text-sm font-medium text-ink-soft hover:text-forest transition-colors">
        <ChevronLeft size={14} /> People
      </Link>

      {/* Header card */}
      <Card className="mb-6 overflow-hidden">
        <div className="h-1 w-full bg-gradient-to-r from-forest via-moss to-sage" />
        <div className="p-5">
          <div className="flex flex-wrap items-start gap-5">
            <div className="flex size-16 shrink-0 items-center justify-center rounded-2xl bg-sage-light text-xl font-bold text-moss">
              {person.firstName[0]}{person.lastName[0]}
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2.5">
                <h1 className="text-2xl font-semibold tracking-tight text-forest">
                  {person.firstName} {person.lastName}
                </h1>
                {person.noSolicitation && (
                  <span className="flex items-center gap-1 rounded-full border border-sand/80 px-2.5 py-1 text-[11px] font-medium text-ink-soft">
                    <Lock size={10} /> No solicitation
                  </span>
                )}
              </div>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {person.roles.map((r) => (
                  <span key={r} className={cn("rounded-full px-2.5 py-0.5 text-xs font-semibold", roleTone[r])}>{r}</span>
                ))}
              </div>
              <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5 text-sm text-ink-soft">
                {person.phone && (
                  <span className="flex items-center gap-1.5"><Phone size={13} className="text-moss" />{person.phone}</span>
                )}
                {person.email && (
                  <span className="flex items-center gap-1.5"><Mail size={13} className="text-moss" />{person.email}</span>
                )}
                {person.city && (
                  <span className="flex items-center gap-1.5"><MapPin size={13} className="text-moss" />{person.city}, {person.state} {person.zip}</span>
                )}
                {person.lastContact && (
                  <span className="flex items-center gap-1.5"><Clock size={13} className="text-moss" />Last contact {person.lastContact}</span>
                )}
              </div>
              {person.notes && (
                <p className="mt-2.5 text-sm text-ink-soft italic">{person.notes}</p>
              )}
            </div>
          </div>

          {/* Stats row */}
          {(person.rescueCount > 0 || person.volunteerHours > 0 || person.donationTotal > 0) && (
            <div className="mt-5 flex flex-wrap gap-3 border-t border-sand/50 pt-4">
              {person.rescueCount > 0 && (
                <div className="flex items-center gap-2 rounded-xl bg-[#EAF1F8] px-3.5 py-2.5">
                  <Leaf size={14} className="text-[#3B6FA0]" />
                  <div>
                    <p className="text-sm font-bold text-charcoal">{person.rescueCount}</p>
                    <p className="text-[10px] text-ink-soft">rescues</p>
                  </div>
                </div>
              )}
              {person.volunteerHours > 0 && (
                <div className="flex items-center gap-2 rounded-xl bg-[#EBF2E7] px-3.5 py-2.5">
                  <Clock size={14} className="text-[#3E6B2C]" />
                  <div>
                    <p className="text-sm font-bold text-charcoal">{person.volunteerHours}h</p>
                    <p className="text-[10px] text-ink-soft">volunteer</p>
                  </div>
                </div>
              )}
              {person.donationTotal > 0 && (
                <div className="flex items-center gap-2 rounded-xl bg-amber-light px-3.5 py-2.5">
                  <Heart size={14} className="text-amber" />
                  <div>
                    <p className="text-sm font-bold text-charcoal">${person.donationTotal}</p>
                    <p className="text-[10px] text-ink-soft">{person.donationCount} gift{person.donationCount !== 1 ? "s" : ""}</p>
                  </div>
                </div>
              )}
              {person.rescueCount > 0 && (
                <div className="flex items-center gap-2 rounded-xl bg-sage-light px-3.5 py-2.5">
                  <Truck size={14} className="text-moss" />
                  <div>
                    <p className="text-sm font-bold text-charcoal">{person.rescueCount}</p>
                    <p className="text-[10px] text-ink-soft">transports</p>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </Card>

      <div className="grid gap-5 lg:grid-cols-2">
        {/* Communication log */}
        <div>
          <SectionHeader>Communication history</SectionHeader>
          <Card>
            {person.communications.length > 0 ? (
              person.communications.map((c, i) => {
                const Icon = channelIcon[c.channel] ?? MessageCircle;
                return (
                  <div key={i} className="flex items-start gap-3 border-b border-sand/50 px-4 py-3.5 last:border-0">
                    <div className="flex size-7 shrink-0 items-center justify-center rounded-lg bg-sage-light text-moss">
                      <Icon size={13} />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm text-charcoal">{c.note}</p>
                      <p className="mt-0.5 text-xs text-ink-soft">{c.date} · {c.channel}</p>
                    </div>
                  </div>
                );
              })
            ) : (
              <p className="px-4 py-8 text-center text-sm text-ink-soft">No communication logged.</p>
            )}
          </Card>
        </div>

        {/* Privacy & settings */}
        <div>
          <SectionHeader>Privacy preferences</SectionHeader>
          <Card className="p-4 space-y-3">
            {[
              { label: "No solicitation / fundraising contact", value: person.noSolicitation },
              { label: "Listed as volunteer",                   value: person.isVolunteer },
              { label: "Listed as member",                      value: person.isMember },
              { label: "Listed as donor",                       value: person.isDonor },
            ].map(({ label, value }) => (
              <div key={label} className="flex items-center justify-between gap-4 py-1">
                <span className="text-sm text-charcoal">{label}</span>
                <span className={cn(
                  "rounded-full px-2.5 py-0.5 text-xs font-semibold",
                  value ? "bg-[#EBF2E7] text-[#3E6B2C]" : "bg-sand/50 text-ink-soft"
                )}>
                  {value ? "Yes" : "No"}
                </span>
              </div>
            ))}
            <div className="pt-2 border-t border-sand/50">
              <p className="text-xs text-ink-soft">
                Privacy preferences are enforced across all reports and exports. Solicitation contacts are excluded from
                donor-facing segments and newsletter lists automatically.
              </p>
            </div>
          </Card>

          {/* Quick links */}
          <SectionHeader className="mt-5">Related records</SectionHeader>
          <Card>
            <Link href="/inbox" className="flex items-center gap-3 border-b border-sand/50 px-4 py-3.5 hover:bg-cream/50 transition-colors">
              <span className="text-sm font-medium text-charcoal flex-1">Rescue requests ({person.rescueCount})</span>
              <ChevronLeft size={14} className="rotate-180 text-sand" />
            </Link>
            <Link href="/patients" className="flex items-center gap-3 border-b border-sand/50 px-4 py-3.5 hover:bg-cream/50 transition-colors">
              <span className="text-sm font-medium text-charcoal flex-1">Patients they found ({person.rescueCount})</span>
              <ChevronLeft size={14} className="rotate-180 text-sand" />
            </Link>
            <Link href="/transport" className="flex items-center gap-3 px-4 py-3.5 hover:bg-cream/50 transition-colors">
              <span className="text-sm font-medium text-charcoal flex-1">Transports ({person.rescueCount})</span>
              <ChevronLeft size={14} className="rotate-180 text-sand" />
            </Link>
          </Card>
        </div>
      </div>
    </BlurFade>
  );
}
