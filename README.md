# WildRehab.io — Clickable Prototype

A modern operating system for wildlife rescue, rehabilitation, release, and impact
reporting. **WRMD is a medical database; WildRehab is an operational command center.**

This is the **Phase 0 prototype**: screens only, no backend, no auth, no database.
All data is static mock data in [`src/lib/data.ts`](src/lib/data.ts), woven around one
demo story — a baby squirrel rescue that flows from public intake to donor story.

## Run it

```bash
npm install
npm run dev
# open http://localhost:3000
```

## The demo flow (pitch script)

1. **Dashboard** (`/`) — "what needs attention now": urgent intakes, overdue meds,
   active transports, release candidates, monthly impact.
2. **Rescue Inbox** (`/inbox`) — public requests as triage cards, sorted by urgency,
   with AI summaries and one-tap actions.
3. **Rescue Detail** (`/inbox/rr-1041`) — the baby squirrel case: AI triage summary,
   finder's own words, condition flags, map, duplicate check, and an AI-suggested SMS
   reply that requires human approval.
4. **Convert to Patient** (`/inbox/rr-1041/convert`) — pre-filled admission form with
   a care-plan template; shows exactly what gets created (feedings, meds, weights,
   timeline, reportable data). Click **Admit patient** →
5. **Patient Profile** (`/patients/p-0042`) — sticky header, status chip, and the
   crucial **Timeline** tab: 9:03 AM request → 10:44 AM admitted → 12:00 PM fed.
   Tabs for Tasks, Medication (with audit note), Feeding, Weights (trend chart), Photos.
6. **Care Tasks** (`/tasks`) — due/overdue/completed views; checking a task completes
   it locally.
7. **Transport Board** (`/transport`) — dispatch columns: Open → Offered/Accepted →
   Active → Delivered, with volunteer assignment.
8. **Mobile preview** (`/mobile`) — the field app in a phone frame: attention counters,
   a transport offer push (Accept/Decline), and the one-handed task completion sheet
   (amount → behavior → photo/note → done).
9. **Impact** (`/impact`) — monthly stats, species breakdown, and donor-safe story
   cards with a private-note vs. public-story toggle (the fundraising differentiator).

## Design system

- Palette: warm cream `#F8F6F1`, forest `#1F3A2E`, moss `#6F8F72`, sage `#A7BFA3`,
  amber `#D8A24A`, muted rust `#B75D4A` — defined as Tailwind v4 `@theme` tokens in
  [`globals.css`](src/app/globals.css).
- Shared primitives (Card, Chip, UrgencyChip, StatCard, SpeciesTile, MapPlaceholder,
  AiBadge) in [`src/components/ui.tsx`](src/components/ui.tsx).
- All AI-generated content is visibly labeled **"AI draft — review before use"** and
  gated behind approve buttons, matching the AI-safety posture in the build brief.

## What's intentionally fake

- Photos are emoji tiles; maps are stylized placeholders (Mapbox later).
- "Phase 2" sidebar items (Volunteers, Messages, Reports, Settings) are disabled stubs.
- Buttons like "Approve & send SMS" and "Export CSV" are visual only.
- Converting any rescue request lands on the demo squirrel patient.

## Next (per the build roadmap)

Phase 1 is the secure foundation: Next.js + Postgres + Drizzle, Clerk auth, org
tenancy, roles/permissions, audit logs, R2 storage, monitoring — then the public
rescue form (Phase 2) makes this real.
