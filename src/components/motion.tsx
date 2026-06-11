"use client";

import { motion, useInView, useMotionValue, useSpring, useMotionValueEvent } from "framer-motion";
import { useRef, type ReactNode } from "react";
import { cn } from "@/lib/utils";

// ─── Shared easing ────────────────────────────────────────
export const ease = [0.22, 1, 0.36, 1] as const;

// ─── BlurFade: premium entrance (blur + fade + rise) ──────
export function BlurFade({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, filter: "blur(10px)", y: 10 }}
      animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
      transition={{ duration: 0.45, ease, delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// ─── StaggerList: staggered list entrance ─────────────────
export function StaggerList({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      initial="hidden"
      animate="show"
      variants={{ hidden: {}, show: { transition: { staggerChildren: 0.055 } } }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 8 },
        show:   { opacity: 1, y: 0, transition: { duration: 0.32, ease } },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// ─── MotionCard: card with hover lift ─────────────────────
export function MotionCard({
  children,
  className,
  urgent,
}: {
  children: ReactNode;
  className?: string;
  urgent?: boolean;
}) {
  return (
    <motion.div
      whileHover={{ y: -2, boxShadow: "0 8px 32px rgba(31,58,46,0.11)" }}
      transition={{ duration: 0.18, ease }}
      className={cn(
        "rounded-xl border border-sand/70 bg-white shadow-[0_1px_4px_rgba(0,0,0,0.05)]",
        urgent && "urgent-border !border-transparent",
        className
      )}
    >
      {children}
    </motion.div>
  );
}

// ─── NumberTicker: animated counter (MagicUI) ─────────────
export function NumberTicker({
  value,
  className,
  prefix = "",
  suffix = "",
}: {
  value: number;
  className?: string;
  prefix?: string;
  suffix?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const motionVal = useMotionValue(0);
  const spring = useSpring(motionVal, { damping: 55, stiffness: 90 });
  const inView = useInView(ref, { once: true });

  // start the spring when visible
  useMotionValueEvent(spring, "change", (v) => {
    if (ref.current) {
      ref.current.textContent =
        prefix + Intl.NumberFormat("en-US").format(Math.round(v)) + suffix;
    }
  });

  if (inView && motionVal.get() === 0) motionVal.set(value);

  return (
    <span ref={ref} className={className}>
      {prefix}0{suffix}
    </span>
  );
}

// ─── AnimatedCheckmark: spring check for task completion ──
export function AnimatedCheckmark({ visible }: { visible: boolean }) {
  return (
    <motion.svg
      viewBox="0 0 12 12"
      fill="none"
      className="size-3"
      initial={{ pathLength: 0, opacity: 0 }}
      animate={{ pathLength: visible ? 1 : 0, opacity: visible ? 1 : 0 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
    >
      <motion.path
        d="M2 6.5L5 9.5L10 3.5"
        stroke="white"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: visible ? 1 : 0 }}
        transition={{ duration: 0.25, ease: "easeOut" }}
      />
    </motion.svg>
  );
}

// ─── SlideUp: mobile bottom sheet spring ──────────────────
export function SlideUp({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <motion.div
      initial={{ y: "100%" }}
      animate={{ y: 0 }}
      exit={{ y: "100%" }}
      transition={{ type: "spring", stiffness: 440, damping: 44, mass: 0.6 }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
