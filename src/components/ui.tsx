"use client";

import { type ReactNode } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { Sparkles, MapPin } from "lucide-react";
import { cn } from "@/lib/utils";
import { NumberTicker } from "@/components/motion";

// ─── Button ───────────────────────────────────────────────
const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg text-sm font-medium transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-moss/40 disabled:pointer-events-none disabled:opacity-50 active:scale-[0.97]",
  {
    variants: {
      variant: {
        default:   "bg-forest text-white shadow-sm hover:bg-forest-deep",
        secondary: "border border-sand/80 bg-white text-forest shadow-sm hover:bg-sage-light",
        ghost:     "text-ink-soft hover:bg-sage-light hover:text-forest",
        danger:    "border border-rust/25 bg-white text-rust hover:bg-rust-light",
        outline:   "border border-sand bg-transparent text-charcoal hover:bg-sage-light",
        gradient: [
          "relative overflow-hidden border-0 text-white shadow-md",
          "bg-gradient-to-r from-forest via-moss to-forest bg-[size:200%_100%]",
          "hover:bg-[position:100%_0] transition-[background-position] duration-500",
        ].join(" "),
      },
      size: {
        default: "h-9 px-4 py-2",
        sm:      "h-7 px-3 text-xs",
        lg:      "h-11 px-6 text-base",
        icon:    "size-9",
      },
    },
    defaultVariants: { variant: "default", size: "default" },
  }
);

interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

export function Button({ className, variant, size, children, ...props }: ButtonProps) {
  return (
    <button className={cn(buttonVariants({ variant, size }), className)} {...props}>
      {children}
    </button>
  );
}

// ─── Badge ────────────────────────────────────────────────
const badgeVariants = cva(
  "inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium whitespace-nowrap",
  {
    variants: {
      variant: {
        default:  "bg-sage-light text-forest",
        success:  "bg-sage-light text-moss",
        warning:  "bg-amber-light text-amber",
        danger:   "bg-rust-light text-rust",
        neutral:  "bg-sand/70 text-ink-soft",
        forest:   "bg-forest text-white",
        outline:  "border border-sand text-ink-soft",
        amber:    "bg-amber-light text-[#8a6420]",
        purple:   "bg-[#EDE9F5] text-[#5B4A78]",
      },
    },
    defaultVariants: { variant: "default" },
  }
);

interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, children, ...props }: BadgeProps) {
  return (
    <span className={cn(badgeVariants({ variant }), className)} {...props}>
      {children}
    </span>
  );
}

// ─── Status → badge variant map ───────────────────────────
const statusVariant: Record<string, VariantProps<typeof badgeVariants>["variant"]> = {
  // Rescue
  "New":              "default",
  "Needs Review":     "default",
  "Needs Response":   "amber",
  "Waiting on Finder":"neutral",
  "Transport Needed": "amber",
  "Transport Assigned":"amber",
  "Incoming":         "default",
  "Admitted":         "forest",
  "Advice Only":      "neutral",
  "Referred":         "neutral",
  "Duplicate":        "neutral",
  "Closed":           "neutral",
  // Patient
  "In Care":          "forest",
  "Critical":         "danger",
  "Stable":           "default",
  "Quarantine":       "amber",
  "Pre-release":      "default",
  "Release Candidate":"success",
  "Released":         "success",
  "Transferred":      "purple",
  "Deceased":         "neutral",
  // Transport
  "Open":             "danger",
  "Offered":          "amber",
  "Accepted":         "default",
  "En Route to Pickup":"default",
  "Picked Up":        "forest",
  "En Route to Center":"forest",
  "Delivered":        "success",
  "Cancelled":        "neutral",
};

export function StatusBadge({ label }: { label: string }) {
  const variant = statusVariant[label] ?? "neutral";
  return (
    <Badge variant={variant}>
      {["Critical", "Open"].includes(label) && (
        <span className="size-1.5 rounded-full bg-current animate-[glow-pulse_2s_ease-in-out_infinite]" />
      )}
      {label}
    </Badge>
  );
}

export function UrgencyBadge({ urgency }: { urgency: "High" | "Medium" | "Low" }) {
  const map = { High: "danger", Medium: "amber", Low: "neutral" } as const;
  return (
    <Badge variant={map[urgency]}>
      {urgency === "High" && <span className="size-1.5 rounded-full bg-current glow-dot" />}
      {urgency} urgency
    </Badge>
  );
}

// ─── Card primitives ──────────────────────────────────────
export function Card({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn("rounded-xl border border-sand/70 bg-white shadow-[0_1px_4px_rgba(0,0,0,0.05)]", className)}>
      {children}
    </div>
  );
}

// UIverse glassmorphism card
export function GlassCard({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn("rounded-xl glass shadow-[0_4px_20px_rgba(31,58,46,0.07)]", className)}>
      {children}
    </div>
  );
}

// ─── Typography helpers ───────────────────────────────────
export function SectionHeader({
  children,
  action,
  className,
}: {
  children: ReactNode;
  action?: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("mb-3 flex items-center justify-between", className)}>
      <h2 className="text-[11px] font-semibold tracking-widest text-ink-soft uppercase">
        {children}
      </h2>
      {action}
    </div>
  );
}

export function PageHeader({
  title,
  subtitle,
  action,
}: {
  title: string;
  subtitle?: string;
  action?: ReactNode;
}) {
  return (
    <div className="mb-7 flex flex-wrap items-end justify-between gap-3">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-forest">{title}</h1>
        {subtitle && <p className="mt-0.5 text-sm text-ink-soft">{subtitle}</p>}
      </div>
      {action}
    </div>
  );
}

// ─── StatCard with animated counter ───────────────────────
export function StatCard({
  label,
  value,
  hint,
  tone = "default",
  icon: Icon,
  href,
}: {
  label: string;
  value: number | string;
  hint?: string;
  tone?: "default" | "alert" | "warn" | "good";
  icon?: React.ComponentType<{ className?: string; size?: number }>;
  href?: string;
}) {
  const tones = {
    default: "text-forest",
    alert:   "text-rust",
    warn:    "text-amber",
    good:    "text-moss",
  };

  const inner = (
    <Card className="group relative overflow-hidden p-4 transition-shadow hover:shadow-[0_4px_20px_rgba(31,58,46,0.09)]">
      {/* Subtle gradient top accent */}
      <div className={cn(
        "absolute inset-x-0 top-0 h-0.5 rounded-t-xl",
        tone === "alert" ? "bg-rust" :
        tone === "warn"  ? "bg-amber" :
        tone === "good"  ? "bg-moss" :
        "bg-forest/20"
      )} />
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0 flex-1">
          <p className="text-[11px] font-semibold tracking-widest text-ink-soft uppercase">{label}</p>
          <p className={cn("mt-1.5 text-3xl font-semibold tabular-nums", tones[tone])}>
            {typeof value === "number"
              ? <NumberTicker value={value} />
              : value}
          </p>
          {hint && <p className="mt-0.5 text-xs text-ink-soft">{hint}</p>}
        </div>
        {Icon && (
          <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-sage-light/80 transition-colors group-hover:bg-sage-light">
            <Icon size={15} className="text-moss" />
          </div>
        )}
      </div>
    </Card>
  );

  if (href) return <a href={href}>{inner}</a>;
  return inner;
}

// ─── AI badge with shimmer (MagicUI) ─────────────────────
export function AiBadge({ label = "AI draft — review before sending" }: { label?: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-moss/20 bg-forest/[0.04] px-2.5 py-1 text-[10px] font-semibold tracking-wide uppercase">
      <Sparkles size={9} className="text-moss" />
      <span className="shimmer-text">{label}</span>
    </span>
  );
}

// ─── Map placeholder ──────────────────────────────────────
export function MapPlaceholder({ label, className }: { label: string; className?: string }) {
  return (
    <div className={cn("relative overflow-hidden rounded-xl border border-sand/60 bg-sage-light/40", className)}>
      {/* Grid road pattern */}
      <svg className="absolute inset-0 size-full opacity-30" aria-hidden>
        <defs>
          <pattern id="map-grid" width="60" height="60" patternUnits="userSpaceOnUse">
            <path d="M0 30H60M30 0V60M0 0L60 60M60 0L0 60" stroke="#A7BFA3" strokeWidth="1" fill="none" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#map-grid)" />
      </svg>
      <div className="relative flex min-h-32 flex-col items-center justify-center gap-2 p-4">
        <div className="flex size-9 items-center justify-center rounded-full bg-forest text-white shadow-lg">
          <MapPin size={16} strokeWidth={2.5} />
        </div>
        <span className="rounded-full bg-white/90 px-3 py-1 text-xs font-medium text-forest shadow-sm">
          {label}
        </span>
      </div>
    </div>
  );
}

// ─── Separator ────────────────────────────────────────────
export function Separator({ className }: { className?: string }) {
  return <div className={cn("h-px w-full bg-sand/60", className)} />;
}
