"use client";

import { Bird, Rabbit, Leaf, Fish, HelpCircle } from "lucide-react";
import { cn } from "@/lib/utils";

type Category = "raptor" | "songbird" | "waterbird" | "mammal" | "reptile" | "fish" | "unknown";

const config: Record<Category, { icon: typeof Bird; bg: string; fg: string }> = {
  raptor:    { icon: Bird,       bg: "bg-amber-light",       fg: "text-[#8a6420]" },
  songbird:  { icon: Bird,       bg: "bg-[#EAF1F8]",         fg: "text-[#3B6FA0]" },
  waterbird: { icon: Bird,       bg: "bg-[#E0EDF0]",         fg: "text-[#29697A]" },
  mammal:    { icon: Rabbit,     bg: "bg-sage-light",        fg: "text-forest" },
  reptile:   { icon: Leaf,       bg: "bg-[#EBF2E7]",         fg: "text-[#3E6B2C]" },
  fish:      { icon: Fish,       bg: "bg-[#E0ECF5]",         fg: "text-[#2A5A7C]" },
  unknown:   { icon: HelpCircle, bg: "bg-sand",              fg: "text-ink-soft" },
};

function categorize(species: string): Category {
  const s = species.toLowerCase();
  if (/(hawk|owl|eagle|kite|falcon|osprey|raptor|vulture)/.test(s))    return "raptor";
  if (/(pelican|heron|egret|ibis|cormorant|duck|goose|stork)/.test(s)) return "waterbird";
  if (/(dove|sparrow|robin|warbler|finch|cardinal|jay|crow|mockingbird|pigeon|wren|thrush|swallow|martin|blackbird|grackle|towhee|bunting|grosbeak|vireo|tanager|oriole|nighthawk|swift|chimney)/.test(s)) return "songbird";
  if (/(squirrel|opossum|rabbit|raccoon|fox|deer|rat|mouse|mink|otter|beaver|muskrat|groundhog|skunk|armadillo|nutria)/.test(s)) return "mammal";
  if (/(turtle|snake|lizard|gecko|tortoise|alligator|crocodile|skink|anole)/.test(s)) return "reptile";
  if (/(fish|bass|catfish|perch|trout|carp)/.test(s))                  return "fish";
  return "unknown";
}

const sizes = {
  sm: { wrap: "size-9  rounded-lg",  icon: 14 },
  md: { wrap: "size-11 rounded-xl",  icon: 18 },
  lg: { wrap: "size-14 rounded-xl",  icon: 22 },
} as const;

interface Props {
  species: string;
  size?: keyof typeof sizes;
  className?: string;
}

export function SpeciesIcon({ species, size = "md", className }: Props) {
  const cat = categorize(species);
  const { icon: Icon, bg, fg } = config[cat];
  const { wrap, icon: iconSize } = sizes[size];

  return (
    <div className={cn("flex shrink-0 items-center justify-center", wrap, bg, className)}>
      <Icon size={iconSize} className={fg} strokeWidth={1.75} />
    </div>
  );
}
