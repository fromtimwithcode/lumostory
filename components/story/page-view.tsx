"use client";

import { cn } from "@/lib/utils";
import type { ClientPage } from "@/lib/types/story";
import { PageImageSkeleton } from "./loading-states";
import { AudioPlayer } from "./audio-player";

interface PageViewProps {
  page: ClientPage;
  totalPages: number;
}

export function PageView({ page, totalPages }: PageViewProps) {
  return (
    <div className="flex flex-col items-center gap-6 px-4 py-6 sm:px-8">
      {/* Illustration */}
      <div className="relative aspect-4/3 w-full max-w-lg overflow-hidden rounded-2xl bg-muted">
        {page.imageUrl ? (
          /* eslint-disable-next-line @next/next/no-img-element */
          <img
            src={page.imageUrl}
            alt={page.imagePrompt}
            className="absolute inset-0 size-full object-cover"
          />
        ) : (
          <PageImageSkeleton className="absolute inset-0" />
        )}
      </div>

      {/* Story text */}
      <div className="w-full max-w-lg space-y-4">
        <p className="text-lg leading-relaxed text-foreground sm:text-xl">
          {page.text}
        </p>

        {/* Page indicator + audio */}
        <div className="flex items-center justify-between">
          <span className="text-sm text-muted-foreground">
            Page {page.pageNumber} of {totalPages}
          </span>
          <AudioPlayer text={page.text} preloadedUrl={page.audioUrl} />
        </div>
      </div>
    </div>
  );
}
