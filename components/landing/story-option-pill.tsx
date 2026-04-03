"use client";

import { cn } from "@/lib/utils";

interface StoryOptionPillProps {
  label: string;
  selected?: boolean;
  onClick?: () => void;
}

export function StoryOptionPill({
  label,
  selected = false,
  onClick,
}: StoryOptionPillProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "rounded-full border px-4 py-2 text-sm font-medium transition-all",
        selected
          ? "border-primary bg-primary/10 text-primary"
          : "border-border bg-card text-muted-foreground hover:border-primary/50 hover:text-foreground"
      )}
    >
      {label}
    </button>
  );
}
