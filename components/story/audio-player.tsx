"use client";

import { Play, Pause, Loader2, Volume2 } from "lucide-react";
import { usePageAudio } from "@/lib/hooks/use-page-audio";
import { cn } from "@/lib/utils";

interface AudioPlayerProps {
  text: string;
  preloadedUrl?: string | null;
  className?: string;
}

export function AudioPlayer({ text, preloadedUrl, className }: AudioPlayerProps) {
  const { isPlaying, isLoading, toggle } = usePageAudio(text, preloadedUrl);

  return (
    <button
      type="button"
      onClick={toggle}
      disabled={isLoading}
      className={cn(
        "inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-all",
        isPlaying
          ? "border-primary bg-primary/10 text-primary"
          : "border-border bg-card text-muted-foreground hover:border-primary/50 hover:text-foreground",
        isLoading && "opacity-70",
        className
      )}
    >
      {isLoading ? (
        <Loader2 className="size-4 animate-spin" />
      ) : isPlaying ? (
        <Pause className="size-4" />
      ) : (
        <Play className="size-4" />
      )}
      <Volume2 className="size-4" />
      <span>{isLoading ? "Loading…" : isPlaying ? "Pause" : "Listen"}</span>
    </button>
  );
}
