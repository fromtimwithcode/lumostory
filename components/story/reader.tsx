"use client";

import { useCallback, useEffect, useMemo, useState, useRef } from "react";
import { ChevronDown, ChevronLeft, ChevronRight, X } from "lucide-react";
import { cn } from "@/lib/utils";
import type { ClientStoryState } from "@/lib/types/story";
import { useAudioPreloader } from "@/lib/hooks/use-audio-preloader";
import { PageView } from "./page-view";

interface StoryReaderProps {
  story: ClientStoryState;
  onClose: () => void;
}

export function StoryReader({ story, onClose }: StoryReaderProps) {
  const [currentPage, setCurrentPage] = useState(0);
  const [direction, setDirection] = useState<"left" | "right">("right");
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [canScrollDown, setCanScrollDown] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  const maxPage = story.pages.length - 1;
  const canGoBack = currentPage > 0;
  const canGoForward = currentPage < maxPage;

  const goTo = useCallback(
    (index: number) => {
      if (index === currentPage || index < 0 || index > maxPage) return;
      setDirection(index > currentPage ? "right" : "left");
      setIsTransitioning(true);
      setTimeout(() => {
        setCurrentPage(index);
        setIsTransitioning(false);
      }, 200);
    },
    [currentPage, maxPage]
  );

  const goBack = useCallback(
    () => canGoBack && goTo(currentPage - 1),
    [canGoBack, currentPage, goTo]
  );
  const goForward = useCallback(
    () => canGoForward && goTo(currentPage + 1),
    [canGoForward, currentPage, goTo]
  );

  // Check if content overflows on page change / resize
  const checkScroll = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    setCanScrollDown(el.scrollHeight - el.scrollTop - el.clientHeight > 8);
  }, []);

  useEffect(() => {
    checkScroll();
  }, [currentPage, checkScroll]);

  useEffect(() => {
    window.addEventListener("resize", checkScroll);
    return () => window.removeEventListener("resize", checkScroll);
  }, [checkScroll]);

  // Keyboard navigation
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") goBack();
      else if (e.key === "ArrowRight") goForward();
      else if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [goBack, goForward, onClose]);

  const page = story.pages[currentPage];

  // Preload all audio in the background as pages arrive
  const pageTexts = useMemo(() => story.pages.map((p) => p.text), [story.pages]);
  useAudioPreloader(pageTexts);

  // Collect all image URLs for preloading
  const imageUrls = story.pages
    .map((p) => p.imageUrl)
    .filter((url): url is string => !!url);

  return (
    <div className="fixed inset-0 z-40 flex flex-col bg-background">
      {/* Preload all page images so navigation is instant */}
      <div className="hidden" aria-hidden>
        {imageUrls.map((url) => (
          /* eslint-disable-next-line @next/next/no-img-element */
          <img key={url} src={url} alt="" />
        ))}
      </div>

      {/* Title bar */}
      <div className="flex items-center justify-between border-b px-4 py-3">
        <h2 className="truncate text-lg font-bold">{story.title}</h2>
        <button
          type="button"
          onClick={onClose}
          className="rounded-full p-2 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
        >
          <X className="size-5" />
        </button>
      </div>

      {/* Page content with transitions */}
      <div ref={containerRef} className="relative min-h-0 flex-1">
        {page && (
          <div
            ref={scrollRef}
            onScroll={checkScroll}
            className={cn(
              "absolute inset-0 overflow-y-auto transition-all duration-200",
              isTransitioning
                ? direction === "right"
                  ? "-translate-x-4 opacity-0"
                  : "translate-x-4 opacity-0"
                : "translate-x-0 opacity-100"
            )}
          >
            <PageView page={page} totalPages={story.totalPages} />
          </div>
        )}

        {/* Scroll indicator */}
        <div
          className={cn(
            "pointer-events-none absolute inset-x-0 bottom-0 flex flex-col items-center transition-opacity duration-300",
            canScrollDown ? "opacity-100" : "opacity-0"
          )}
        >
          <div className="h-16 w-full bg-gradient-to-t from-background to-transparent" />
          <div className="absolute bottom-2 animate-bounce">
            <ChevronDown className="size-5 text-muted-foreground" />
          </div>
        </div>
      </div>

      {/* Navigation bar */}
      <div className="flex items-center justify-between border-t px-4 py-3">
        <button
          type="button"
          onClick={goBack}
          disabled={!canGoBack}
          className="rounded-full p-2 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground disabled:opacity-30"
        >
          <ChevronLeft className="size-6" />
        </button>

        {/* Page dots */}
        <div className="flex items-center gap-1.5">
          {Array.from({ length: story.totalPages }, (_, i) => {
            const exists = i < story.pages.length;
            const active = i === currentPage;
            return (
              <button
                key={i}
                type="button"
                onClick={() => exists && goTo(i)}
                disabled={!exists}
                className={cn(
                  "size-2.5 rounded-full transition-all",
                  active
                    ? "scale-125 bg-primary"
                    : exists
                      ? "bg-primary/30 hover:bg-primary/50"
                      : "animate-pulse bg-muted-foreground/20"
                )}
              />
            );
          })}
        </div>

        <button
          type="button"
          onClick={goForward}
          disabled={!canGoForward}
          className="rounded-full p-2 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground disabled:opacity-30"
        >
          <ChevronRight className="size-6" />
        </button>
      </div>
    </div>
  );
}
