"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

// ── Rotating status messages ────────────────────────────────────────────────

const MESSAGES = [
  "Imagining your story…",
  "Dreaming up characters…",
  "Building a world just for you…",
  "Choosing the perfect opening line…",
  "The words are flowing…",
  "Turning the page…",
  "Plot twist incoming…",
  "The characters are finding their voice…",
  "Painting the illustrations…",
  "Mixing the perfect colors…",
  "Bringing the scenes to life…",
  "Adding brushstrokes of magic…",
  "Almost ready to read…",
];

// ── Main overlay ────────────────────────────────────────────────────────────

export function GeneratingOverlay() {
  const [index, setIndex] = useState(0);
  const [isExiting, setIsExiting] = useState(false);
  const [displayedIndex, setDisplayedIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setIsExiting(true);
      setTimeout(() => {
        setIndex((i) => (i + 1) % MESSAGES.length);
        setDisplayedIndex((i) => (i + 1) % MESSAGES.length);
        setIsExiting(false);
      }, 300);
    }, 2800);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-background">
      <div className="flex flex-col items-center gap-10">
        {/* Orbital animation */}
        <div className="relative flex size-32 items-center justify-center">
          <div className="absolute inset-0 animate-spin-slow rounded-full border-2 border-primary/20" />
          <div
            className="absolute -top-0.5 left-1/2 size-2 -translate-x-1/2 animate-spin-slow rounded-full bg-primary/60"
            style={{ transformOrigin: "50% calc(50% + 64px)" }}
          />

          <div className="absolute inset-4 animate-spin-medium rounded-full border-2 border-lumo-gold/25" />
          <div
            className="absolute left-1/2 top-4 size-1.5 -translate-x-1/2 animate-spin-medium rounded-full bg-lumo-gold/70"
            style={{ transformOrigin: "50% calc(50% + 48px)" }}
          />

          <div className="absolute inset-9 animate-spin-fast rounded-full border border-lumo-mint/30" />

          <div className="relative size-4">
            <div className="absolute inset-0 animate-pulse rounded-full bg-primary/30 blur-md" />
            <div className="absolute inset-0.5 rounded-full bg-primary" />
          </div>
        </div>

        {/* Rotating status text */}
        <div className="relative h-7 overflow-hidden">
          <p
            className={cn(
              "text-lg font-semibold text-foreground transition-all duration-300",
              isExiting
                ? "-translate-y-2 opacity-0"
                : "translate-y-0 opacity-100"
            )}
          >
            {MESSAGES[displayedIndex]}
          </p>
        </div>
      </div>
    </div>
  );
}

// ── Image skeleton ──────────────────────────────────────────────────────────

export function PageImageSkeleton({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "animate-shimmer rounded-2xl bg-gradient-to-r from-muted via-muted/50 to-muted bg-[length:200%_100%]",
        className
      )}
    />
  );
}
