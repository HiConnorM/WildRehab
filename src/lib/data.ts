// Mock data layer for the WildRehab.io clickable prototype.
// Everything is static and woven around one demo story:
// a baby squirrel rescue request that flows from public intake → triage →
// transport → patient record → care tasks → monthly impact.

export type Urgency = "High" | "Medium" | "Low";

export type RescueStatus =
  | "New"
  | "Needs Review"
  | "Needs Response"
  | "Waiting on Finder"
  | "Transport Needed"
  | "Transport Assigned"
  | "Incoming"
  | "Admitted"
  | "Advice Only"
  | "Referred"
  | "Duplicate"
  | "Closed";

export type PatientStatus =
  | "In Care"
  | "Critical"
  | "Stable"
  | "Quarantine"
  | "Pre-release"
  | "Release Candidate"
  | "Released"
  | "Transferred"
  | "Deceased";

export interface RescueRequest {
  id: string;
  ref: string;
  species: string;
  emoji: string;
  headline: string;
  reason: string;
  location: string;
  distanceMiles: number;
  submittedAgo: string;
  photoCount: number;
  urgency: Urgency;
  status: RescueStatus;
  finder: { name: string; phone: string };
  description: string;
  aiSummary: string;
  flags: { label: string; value: boolean }[];
  suggestedResponse: string;
  duplicateOf?: string;
  patientId?: string;
}

export interface TimelineEvent {
  time: string;
  label: string;
  detail?: string;
  kind:
    | "intake"
    | "photo"
    | "message"
    | "transport"
    | "weight"
    | "medication"
    | "feeding"
    | "task"
    | "note"
    | "status";
}

export interface WeightEntry {
  date: string;
  grams: number;
  by: string;
}

export interface Patient {
  id: string;
  caseNumber: string;
  species: string;
  scientificName: string;
  emoji: string;
  status: PatientStatus;
  ageClass: string;
  sex: string;
  intakeDate: string;
  intakeReason: string;
  currentWeight: string;
  enclosure: string;
  nextTask: string;
  finder?: string;
  timeline: TimelineEvent[];
  weights: WeightEntry[];
  daysInCare: number;
}

export type TaskStatus = "due" | "overdue" | "upcoming" | "done";

export interface CareTask {
  id: string;
  patientId: string;
  patientLabel: string;
  emoji: string;
  type:
    | "Feeding"
    | "Medication"
    | "Weight Check"
    | "Exam"
    | "Cleaning"
    | "Hydration"
    | "Release Assessment";
  title: string;
  dueAt: string;
  assignee: string;
  priority: Urgency;
  status: TaskStatus;
  instructions?: string;
}

export type TransportStatus =
  | "Open"
  | "Offered"
  | "Accepted"
  | "En Route to Pickup"
  | "Picked Up"
  | "En Route to Center"
  | "Delivered"
  | "Cancelled";

export interface TransportJob {
  id: string;
  animal: string;
  emoji: string;
  pickup: string;
  dropoff: string;
  window: string;
  urgency: Urgency;
  status: TransportStatus;
  volunteer?: string;
  distanceMiles: number;
  rescueRef?: string;
}

// ---------------------------------------------------------------------------
// Rescue requests
// ---------------------------------------------------------------------------

export const rescueRequests: RescueRequest[] = [
  {
    id: "rr-1041",
    ref: "RQ-1041",
    species: "Eastern Gray Squirrel",
    emoji: "🐿️",
    headline: "Baby squirrel — possible cat attack",
    reason: "Cat attack (suspected)",
    location: "Ponchatoula, LA",
    distanceMiles: 6.4,
    submittedAgo: "8 min ago",
    photoCount: 3,
    urgency: "High",
    status: "New",
    finder: { name: "Sarah Bertrand", phone: "(985) 555-0142" },
    description:
      "My cat brought this baby squirrel to the porch about an hour ago. It's breathing but very still and there's a small wound on its side. I have it in a shoebox with a towel right now. I can drive partway but not all the way to Hammond.",
    aiSummary:
      "Finder reports a juvenile squirrel found after suspected cat contact. Animal is alive, lethargic, and contained in a shoebox with a towel. Small visible wound on flank. Location appears residential in Ponchatoula. Urgency: high — cat saliva exposure typically requires antibiotics within hours.",
    flags: [
      { label: "Contained", value: true },
      { label: "Visible injury", value: true },
      { label: "Near pets", value: true },
      { label: "Near road", value: false },
      { label: "Near water", value: false },
    ],
    suggestedResponse:
      "Thank you for keeping the squirrel safe, Sarah. Please keep the box somewhere warm, dark, and quiet, and don't offer food or water — cat contact needs treatment first. A volunteer transporter can meet you this afternoon. Does a pickup before 3:30 PM work?",
  },
  {
    id: "rr-1040",
    ref: "RQ-1040",
    species: "Red-shouldered Hawk",
    emoji: "🦅",
    headline: "Hawk on ground after window strike",
    reason: "Window strike",
    location: "Hammond, LA",
    distanceMiles: 2.1,
    submittedAgo: "26 min ago",
    photoCount: 2,
    urgency: "High",
    status: "Transport Needed",
    finder: { name: "Marcus Lee", phone: "(985) 555-0177" },
    description:
      "A hawk flew into our office window and is sitting on the ground breathing hard. It hasn't moved in 20 minutes. We put a laundry basket over it.",
    aiSummary:
      "Adult red-shouldered hawk grounded after window collision at a commercial building. Conscious, breathing labored, not attempting flight. Finder has it covered with a basket. Urgency: high — possible head trauma; raptor handling experience needed for pickup.",
    flags: [
      { label: "Contained", value: true },
      { label: "Visible injury", value: false },
      { label: "Near road", value: true },
      { label: "Near pets", value: false },
      { label: "Near water", value: false },
    ],
    suggestedResponse:
      "Thank you — the basket is exactly right. Please keep people and noise away from it. We're dispatching a trained raptor volunteer now; they'll call when 10 minutes out.",
  },
  {
    id: "rr-1039",
    ref: "RQ-1039",
    species: "Virginia Opossum",
    emoji: "🦝",
    headline: "Four joeys, mother hit by car",
    reason: "Orphaned — vehicle strike",
    location: "Covington, LA",
    distanceMiles: 18.9,
    submittedAgo: "1 hr ago",
    photoCount: 4,
    urgency: "Medium",
    status: "Needs Response",
    finder: { name: "Dana Tran", phone: "(985) 555-0163" },
    description:
      "Found a dead opossum on the road this morning and there were four babies still in her pouch, all moving. I have them in a box with a heating pad on low.",
    aiSummary:
      "Four opossum joeys recovered from deceased mother after vehicle strike. All four reported active; finder has provided supplemental heat correctly. Joeys appear furred in photos (~9–10 weeks). Urgency: medium — stable with heat, but need formula within several hours.",
    flags: [
      { label: "Contained", value: true },
      { label: "Heat provided", value: true },
      { label: "Near road", value: false },
      { label: "Near pets", value: false },
      { label: "Near water", value: false },
    ],
    suggestedResponse:
      "You did everything right, Dana — the heating pad on low is perfect. Please don't feed them anything yet. Can you bring them to the center today, or would a volunteer pickup help?",
  },
  {
    id: "rr-1038",
    ref: "RQ-1038",
    species: "Mourning Dove",
    emoji: "🕊️",
    headline: "Fledgling on ground — likely normal",
    reason: "Healthy fledgling (suspected)",
    location: "Baton Rouge, LA",
    distanceMiles: 41.2,
    submittedAgo: "2 hrs ago",
    photoCount: 1,
    urgency: "Low",
    status: "Waiting on Finder",
    finder: { name: "Keisha Holmes", phone: "(225) 555-0119" },
    description:
      "There's a young bird hopping around my yard that can't fly. The parents seem to be nearby. Should I bring it in?",
    aiSummary:
      "Photo shows a fully feathered mourning dove fledgling — likely a normal developmental stage, not an emergency. Parents reported nearby. Recommended: advice-only response asking finder to monitor and keep pets indoors for 48 hours.",
    flags: [
      { label: "Contained", value: false },
      { label: "Parents nearby", value: true },
      { label: "Near pets", value: true },
      { label: "Near road", value: false },
      { label: "Near water", value: false },
    ],
    suggestedResponse:
      "Good news — this looks like a healthy fledgling learning to fly, which is normal! Please keep cats and dogs inside for the next day or two and watch from a distance. If the parents don't return by tomorrow evening, send us another photo.",
  },
  {
    id: "rr-1037",
    ref: "RQ-1037",
    species: "Eastern Box Turtle",
    emoji: "🐢",
    headline: "Turtle with cracked shell",
    reason: "Vehicle strike",
    location: "Mandeville, LA",
    distanceMiles: 24.5,
    submittedAgo: "3 hrs ago",
    photoCount: 2,
    urgency: "Medium",
    status: "Transport Assigned",
    finder: { name: "Paul Nguyen", phone: "(985) 555-0188" },
    description:
      "Found a box turtle at the edge of the road with a crack across the top of its shell. It's alert and moving its legs. It's in a bin in my garage.",
    aiSummary:
      "Adult eastern box turtle with a dorsal carapace fracture, alert and responsive. Contained safely. Shell fractures are very treatable when stabilized promptly. Urgency: medium. Transport assigned — volunteer J. Comeaux, pickup window 4:00–5:00 PM.",
    flags: [
      { label: "Contained", value: true },
      { label: "Visible injury", value: true },
      { label: "Near road", value: true },
      { label: "Near pets", value: false },
      { label: "Near water", value: false },
    ],
    suggestedResponse:
      "Thanks for getting it off the road, Paul. Please keep the bin dry — no water — and somewhere quiet. Jess, one of our volunteers, will pick up between 4 and 5 PM today.",
  },
  {
    id: "rr-1036",
    ref: "RQ-1036",
    species: "Raccoon",
    emoji: "🦝",
    headline: "Raccoon acting tame in daylight",
    reason: "Abnormal behavior",
    location: "Slidell, LA",
    distanceMiles: 38.7,
    submittedAgo: "5 hrs ago",
    photoCount: 1,
    urgency: "High",
    status: "Referred",
    finder: { name: "Tom Abadie", phone: "(985) 555-0107" },
    description:
      "An adult raccoon has been walking around our yard all morning, not afraid of us at all. Is something wrong with it?",
    aiSummary:
      "Adult raccoon showing daytime activity and reduced fear response — rabies-vector species with abnormal behavior. Per organization policy, this species/presentation is referred to LDWF. Finder advised not to approach. Referral message sent with agency contact.",
    flags: [
      { label: "Contained", value: false },
      { label: "Rabies vector", value: true },
      { label: "Near pets", value: true },
      { label: "Near road", value: false },
      { label: "Near water", value: false },
    ],
    suggestedResponse:
      "Please don't approach or try to contain this animal. Because of its behavior, this needs to go through Louisiana Wildlife & Fisheries — their nuisance line is (800) 442-2511. Keep pets and children indoors until it has moved on.",
  },
  {
    id: "rr-1035",
    ref: "RQ-1035",
    species: "Brown Pelican",
    emoji: "🪿",
    headline: "Pelican tangled in fishing line",
    reason: "Fishing line entanglement",
    location: "Madisonville, LA",
    distanceMiles: 29.3,
    submittedAgo: "6 hrs ago",
    photoCount: 3,
    urgency: "Medium",
    status: "Incoming",
    finder: { name: "Rita Falgoust", phone: "(985) 555-0151" },
    description:
      "A pelican at the marina has fishing line wrapped around its wing and beak. Two of us managed to wrap it in a towel and it's in a dog crate.",
    aiSummary:
      "Brown pelican entangled in monofilament line affecting wing and beak, safely crated by finders. Line entanglement risks tissue damage — needs careful removal and wound check. Finders are driving it in now; ETA approximately 40 minutes.",
    flags: [
      { label: "Contained", value: true },
      { label: "Visible injury", value: true },
      { label: "Near water", value: true },
      { label: "Near road", value: false },
      { label: "Near pets", value: false },
    ],
    suggestedResponse:
      "Wonderful work crating it safely. Please don't try to cut the line yourselves — beaks and wings are delicate. We'll have an intake exam ready when you arrive.",
  },
];

// ---------------------------------------------------------------------------
// Patients
// ---------------------------------------------------------------------------

export const patients: Patient[] = [
  {
    id: "p-0042",
    caseNumber: "2026-0042",
    species: "Eastern Gray Squirrel",
    scientificName: "Sciurus carolinensis",
    emoji: "🐿️",
    status: "In Care",
    ageClass: "Juvenile",
    sex: "Female",
    intakeDate: "Jun 10, 2026",
    intakeReason: "Cat attack",
    currentWeight: "82 g",
    enclosure: "Nursery · Cage 4",
    nextTask: "Formula feeding at 2:00 PM",
    finder: "Sarah Bertrand",
    daysInCare: 0,
    timeline: [
      { time: "9:03 AM", label: "Rescue request submitted", detail: "Public form · Ponchatoula, LA", kind: "intake" },
      { time: "9:04 AM", label: "AI summary generated", detail: "Urgency scored High — cat contact", kind: "note" },
      { time: "9:14 AM", label: "Finder texted", detail: "Keep warm/dark/quiet instructions sent", kind: "message" },
      { time: "9:31 AM", label: "Transport assigned", detail: "Volunteer: Jess Comeaux", kind: "transport" },
      { time: "10:02 AM", label: "Transport accepted", detail: "Pickup ETA 10:40 AM", kind: "transport" },
      { time: "10:44 AM", label: "Patient admitted", detail: "Converted from RQ-1041", kind: "status" },
      { time: "10:46 AM", label: "Intake photos uploaded", detail: "3 photos", kind: "photo" },
      { time: "10:48 AM", label: "Weight recorded", detail: "82 g", kind: "weight" },
      { time: "11:00 AM", label: "Medication order created", detail: "Clavamox 6.25 mg PO BID × 7 days — Dr. Boudreaux", kind: "medication" },
      { time: "11:05 AM", label: "Care plan applied", detail: "Orphaned juvenile squirrel protocol — formula q4h, daily weight", kind: "task" },
      { time: "11:10 AM", label: "Subcutaneous fluids given", detail: "4 mL LRS — slightly dehydrated", kind: "medication" },
      { time: "12:00 PM", label: "Feeding completed", detail: "Formula 4 mL offered, 3.5 mL taken — good suckle reflex", kind: "feeding" },
      { time: "2:00 PM", label: "Feeding due", detail: "Formula 4 mL", kind: "feeding" },
    ],
    weights: [{ date: "Jun 10", grams: 82, by: "M. Okafor" }],
  },
  {
    id: "p-0041",
    caseNumber: "2026-0041",
    species: "Red-shouldered Hawk",
    scientificName: "Buteo lineatus",
    emoji: "🦅",
    status: "Critical",
    ageClass: "Adult",
    sex: "Unknown",
    intakeDate: "Jun 9, 2026",
    intakeReason: "Window strike",
    currentWeight: "548 g",
    enclosure: "ICU · Incubator 2",
    nextTask: "Neuro recheck at 3:00 PM",
    daysInCare: 1,
    timeline: [
      { time: "Jun 9, 2:15 PM", label: "Patient admitted", detail: "Window strike, suspected head trauma", kind: "status" },
      { time: "Jun 9, 2:30 PM", label: "Intake exam", detail: "Anisocoria noted, no fractures palpated", kind: "note" },
      { time: "Jun 9, 2:45 PM", label: "Medication order created", detail: "Meloxicam 0.5 mg/kg PO SID", kind: "medication" },
      { time: "Jun 10, 8:00 AM", label: "Weight recorded", detail: "548 g", kind: "weight" },
      { time: "Jun 10, 8:10 AM", label: "Note added", detail: "Standing, tracking movement — improvement", kind: "note" },
    ],
    weights: [
      { date: "Jun 9", grams: 552, by: "Dr. Boudreaux" },
      { date: "Jun 10", grams: 548, by: "M. Okafor" },
    ],
  },
  {
    id: "p-0040",
    caseNumber: "2026-0040",
    species: "Virginia Opossum (×4)",
    scientificName: "Didelphis virginiana",
    emoji: "🦝",
    status: "Stable",
    ageClass: "Juvenile",
    sex: "Mixed",
    intakeDate: "Jun 8, 2026",
    intakeReason: "Orphaned — vehicle strike",
    currentWeight: "96–112 g",
    enclosure: "Nursery · Cage 7",
    nextTask: "Formula feeding at 2:30 PM",
    daysInCare: 2,
    timeline: [
      { time: "Jun 8, 11:20 AM", label: "Patients admitted", detail: "Four joeys from deceased mother", kind: "status" },
      { time: "Jun 8, 11:40 AM", label: "Weights recorded", detail: "94 g / 98 g / 101 g / 108 g", kind: "weight" },
      { time: "Jun 10, 8:30 AM", label: "Feeding completed", detail: "All four self-lapping formula", kind: "feeding" },
    ],
    weights: [
      { date: "Jun 8", grams: 100, by: "T. Vu" },
      { date: "Jun 9", grams: 103, by: "T. Vu" },
      { date: "Jun 10", grams: 106, by: "M. Okafor" },
    ],
  },
  {
    id: "p-0038",
    caseNumber: "2026-0038",
    species: "Eastern Box Turtle",
    scientificName: "Terrapene carolina",
    emoji: "🐢",
    status: "In Care",
    ageClass: "Adult",
    sex: "Male",
    intakeDate: "Jun 6, 2026",
    intakeReason: "Vehicle strike — shell fracture",
    currentWeight: "412 g",
    enclosure: "Reptile Room · Tub 3",
    nextTask: "Wound check at 5:00 PM",
    daysInCare: 4,
    timeline: [
      { time: "Jun 6, 4:50 PM", label: "Patient admitted", detail: "Dorsal carapace fracture", kind: "status" },
      { time: "Jun 6, 5:30 PM", label: "Shell stabilized", detail: "Fracture cleaned and bridged", kind: "note" },
      { time: "Jun 10, 9:00 AM", label: "Wound check", detail: "No infection, healing well", kind: "note" },
    ],
    weights: [
      { date: "Jun 6", grams: 405, by: "Dr. Boudreaux" },
      { date: "Jun 10", grams: 412, by: "T. Vu" },
    ],
  },
  {
    id: "p-0035",
    caseNumber: "2026-0035",
    species: "Barred Owl",
    scientificName: "Strix varia",
    emoji: "🦉",
    status: "Release Candidate",
    ageClass: "Adult",
    sex: "Female",
    intakeDate: "May 14, 2026",
    intakeReason: "Vehicle strike — wing fracture",
    currentWeight: "801 g",
    enclosure: "Flight Pen 1",
    nextTask: "Release assessment Jun 12",
    daysInCare: 27,
    timeline: [
      { time: "May 14", label: "Patient admitted", detail: "Left ulna fracture", kind: "status" },
      { time: "May 30", label: "Moved to Flight Pen 1", detail: "Wrap removed, flight conditioning started", kind: "status" },
      { time: "Jun 8", label: "Flight assessment", detail: "Silent flight, strong lift, 10 passes", kind: "note" },
      { time: "Jun 10", label: "Status changed", detail: "Marked Release Candidate", kind: "status" },
    ],
    weights: [
      { date: "May 14", grams: 762, by: "Dr. Boudreaux" },
      { date: "May 28", grams: 788, by: "T. Vu" },
      { date: "Jun 8", grams: 801, by: "M. Okafor" },
    ],
  },
  {
    id: "p-0029",
    caseNumber: "2026-0029",
    species: "Brown Pelican",
    scientificName: "Pelecanus occidentalis",
    emoji: "🪿",
    status: "Released",
    ageClass: "Adult",
    sex: "Male",
    intakeDate: "Apr 22, 2026",
    intakeReason: "Fishing line entanglement",
    currentWeight: "3.4 kg",
    enclosure: "—",
    nextTask: "—",
    daysInCare: 31,
    timeline: [
      { time: "Apr 22", label: "Patient admitted", detail: "Line entanglement, wing laceration", kind: "status" },
      { time: "May 23", label: "Released", detail: "Lake Pontchartrain shoreline, Madisonville", kind: "status" },
    ],
    weights: [
      { date: "Apr 22", grams: 3120, by: "Dr. Boudreaux" },
      { date: "May 20", grams: 3400, by: "T. Vu" },
    ],
  },
];

// ---------------------------------------------------------------------------
// Care tasks
// ---------------------------------------------------------------------------

export const careTasks: CareTask[] = [
  {
    id: "t-201",
    patientId: "p-0041",
    patientLabel: "2026-0041 · Red-shouldered Hawk",
    emoji: "🦅",
    type: "Medication",
    title: "Meloxicam 0.27 mg PO",
    dueAt: "1:00 PM",
    assignee: "M. Okafor",
    priority: "High",
    status: "overdue",
    instructions: "Give with food. Note any head tilt or pupil asymmetry.",
  },
  {
    id: "t-202",
    patientId: "p-0042",
    patientLabel: "2026-0042 · Eastern Gray Squirrel",
    emoji: "🐿️",
    type: "Feeding",
    title: "Formula 4 mL, syringe",
    dueAt: "2:00 PM",
    assignee: "T. Vu",
    priority: "High",
    status: "due",
    instructions: "Fox Valley 20/50, warmed. Stimulate after feeding. Log mL consumed.",
  },
  {
    id: "t-203",
    patientId: "p-0042",
    patientLabel: "2026-0042 · Eastern Gray Squirrel",
    emoji: "🐿️",
    type: "Medication",
    title: "Clavamox 6.25 mg PO",
    dueAt: "2:00 PM",
    assignee: "T. Vu",
    priority: "High",
    status: "due",
    instructions: "Give after feeding. Watch for soft stool.",
  },
  {
    id: "t-204",
    patientId: "p-0040",
    patientLabel: "2026-0040 · Virginia Opossum (×4)",
    emoji: "🦝",
    type: "Feeding",
    title: "Formula bowls, all four joeys",
    dueAt: "2:30 PM",
    assignee: "T. Vu",
    priority: "Medium",
    status: "due",
    instructions: "Confirm each joey is lapping. Note any not eating.",
  },
  {
    id: "t-205",
    patientId: "p-0041",
    patientLabel: "2026-0041 · Red-shouldered Hawk",
    emoji: "🦅",
    type: "Exam",
    title: "Neuro recheck",
    dueAt: "3:00 PM",
    assignee: "Dr. Boudreaux",
    priority: "High",
    status: "upcoming",
    instructions: "Pupil response, stance, tracking. Decide on mouse offering tonight.",
  },
  {
    id: "t-206",
    patientId: "p-0038",
    patientLabel: "2026-0038 · Eastern Box Turtle",
    emoji: "🐢",
    type: "Exam",
    title: "Shell wound check",
    dueAt: "5:00 PM",
    assignee: "M. Okafor",
    priority: "Medium",
    status: "upcoming",
    instructions: "Check bridge adhesion, photograph fracture site.",
  },
  {
    id: "t-207",
    patientId: "p-0040",
    patientLabel: "2026-0040 · Virginia Opossum (×4)",
    emoji: "🦝",
    type: "Cleaning",
    title: "Clean enclosure, fresh bedding",
    dueAt: "5:30 PM",
    assignee: "Volunteer shift",
    priority: "Low",
    status: "upcoming",
  },
  {
    id: "t-208",
    patientId: "p-0042",
    patientLabel: "2026-0042 · Eastern Gray Squirrel",
    emoji: "🐿️",
    type: "Feeding",
    title: "Formula 4 mL, syringe",
    dueAt: "6:00 PM",
    assignee: "Evening shift",
    priority: "High",
    status: "upcoming",
  },
  {
    id: "t-209",
    patientId: "p-0035",
    patientLabel: "2026-0035 · Barred Owl",
    emoji: "🦉",
    type: "Release Assessment",
    title: "Final flight assessment",
    dueAt: "Jun 12, 8:00 AM",
    assignee: "Dr. Boudreaux",
    priority: "Medium",
    status: "upcoming",
    instructions: "If passes: schedule release at original rescue location.",
  },
  {
    id: "t-210",
    patientId: "p-0042",
    patientLabel: "2026-0042 · Eastern Gray Squirrel",
    emoji: "🐿️",
    type: "Weight Check",
    title: "Morning weight",
    dueAt: "Tomorrow, 8:00 AM",
    assignee: "Morning shift",
    priority: "Medium",
    status: "upcoming",
  },
  {
    id: "t-198",
    patientId: "p-0040",
    patientLabel: "2026-0040 · Virginia Opossum (×4)",
    emoji: "🦝",
    type: "Feeding",
    title: "Formula bowls, all four joeys",
    dueAt: "8:30 AM",
    assignee: "T. Vu",
    priority: "Medium",
    status: "done",
  },
  {
    id: "t-199",
    patientId: "p-0042",
    patientLabel: "2026-0042 · Eastern Gray Squirrel",
    emoji: "🐿️",
    type: "Feeding",
    title: "Formula 4 mL, syringe",
    dueAt: "12:00 PM",
    assignee: "T. Vu",
    priority: "High",
    status: "done",
  },
];

// ---------------------------------------------------------------------------
// Transport
// ---------------------------------------------------------------------------

export const transportJobs: TransportJob[] = [
  {
    id: "tr-88",
    animal: "Baby squirrel (RQ-1041)",
    emoji: "🐿️",
    pickup: "Ponchatoula, LA",
    dropoff: "Geaux Wild Center, Hammond",
    window: "Before 3:30 PM",
    urgency: "High",
    status: "Picked Up",
    volunteer: "Jess Comeaux",
    distanceMiles: 6.4,
    rescueRef: "rr-1041",
  },
  {
    id: "tr-89",
    animal: "Red-shouldered Hawk (RQ-1040)",
    emoji: "🦅",
    pickup: "Hammond, LA — office park",
    dropoff: "Geaux Wild Center, Hammond",
    window: "ASAP",
    urgency: "High",
    status: "Open",
    distanceMiles: 2.1,
    rescueRef: "rr-1040",
  },
  {
    id: "tr-90",
    animal: "Eastern Box Turtle (RQ-1037)",
    emoji: "🐢",
    pickup: "Mandeville, LA",
    dropoff: "Geaux Wild Center, Hammond",
    window: "4:00 – 5:00 PM",
    urgency: "Medium",
    status: "Accepted",
    volunteer: "Jess Comeaux",
    distanceMiles: 24.5,
    rescueRef: "rr-1037",
  },
  {
    id: "tr-91",
    animal: "Opossum joeys ×4 (RQ-1039)",
    emoji: "🦝",
    pickup: "Covington, LA",
    dropoff: "Geaux Wild Center, Hammond",
    window: "Today, flexible",
    urgency: "Medium",
    status: "Offered",
    volunteer: "Offered to R. Duplantis",
    distanceMiles: 18.9,
    rescueRef: "rr-1039",
  },
  {
    id: "tr-86",
    animal: "Great Egret — fishing hook",
    emoji: "🪿",
    pickup: "Manchac, LA",
    dropoff: "Geaux Wild Center, Hammond",
    window: "Completed 11:20 AM",
    urgency: "Medium",
    status: "Delivered",
    volunteer: "R. Duplantis",
    distanceMiles: 14.2,
  },
];

// ---------------------------------------------------------------------------
// Impact
// ---------------------------------------------------------------------------

export const impact = {
  month: "June 2026",
  admitted: 126,
  released: 38,
  inCare: 24,
  speciesHelped: 17,
  volunteerHours: 412,
  transportsCompleted: 31,
  careValue: "$8,420",
  releaseRate: 68,
  topIntakeReasons: [
    { reason: "Orphaned juvenile", count: 41 },
    { reason: "Cat attack", count: 23 },
    { reason: "Vehicle strike", count: 19 },
    { reason: "Window strike", count: 12 },
    { reason: "Fishing line / hook", count: 9 },
  ],
  speciesBreakdown: [
    { species: "Eastern Gray Squirrel", count: 34, emoji: "🐿️" },
    { species: "Virginia Opossum", count: 27, emoji: "🦝" },
    { species: "Songbirds (mixed)", count: 22, emoji: "🐦" },
    { species: "Raptors", count: 14, emoji: "🦅" },
    { species: "Turtles & reptiles", count: 11, emoji: "🐢" },
    { species: "Waterbirds", count: 9, emoji: "🪿" },
    { species: "Rabbits", count: 9, emoji: "🐇" },
  ],
  stories: [
    {
      id: "s-1",
      title: "A second chance for a tiny squirrel",
      emoji: "🐿️",
      patient: "2026-0042",
      privateNote:
        "Cat attack, puncture wounds left flank, Clavamox BID started, SQ fluids 4 mL, 82 g on intake, good suckle reflex.",
      publicStory:
        "This young squirrel came into care after being found injured near a home in Ponchatoula. She is now safe, warm, and receiving specialized care from licensed wildlife rehabilitators — and she took her first full feeding this afternoon.",
    },
    {
      id: "s-2",
      title: "An owl returns to the night sky",
      emoji: "🦉",
      patient: "2026-0035",
      privateNote:
        "Left ulna fracture, wrap 14 days, flight conditioning 10 days, silent flight confirmed, weight 801 g, release assessment scheduled.",
      publicStory:
        "After four weeks of care and flight conditioning, this barred owl is days away from returning to the wild — right back to the woods where she was found. Her recovery was made possible by your support.",
    },
    {
      id: "s-3",
      title: "A pelican flies free",
      emoji: "🪿",
      patient: "2026-0029",
      privateNote:
        "Monofilament entanglement, wing laceration debrided, 31 days in care, gained 280 g, released Lake Pontchartrain 5/23.",
      publicStory:
        "Tangled in fishing line and unable to fly, this brown pelican spent a month in our care. Last week, he stretched his wings over Lake Pontchartrain and flew free — exactly where he belongs.",
    },
  ],
};

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

export function getRescueRequest(id: string) {
  return rescueRequests.find((r) => r.id === id);
}

export function getPatient(id: string) {
  return patients.find((p) => p.id === id);
}

export function tasksForPatient(patientId: string) {
  return careTasks.filter((t) => t.patientId === patientId);
}
