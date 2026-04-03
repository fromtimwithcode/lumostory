"use client";

import { useStoryGeneration } from "@/lib/hooks/use-story-generation";
import { CreationForm } from "@/components/story/creation-form";
import { GeneratingOverlay } from "@/components/story/loading-states";
import { StoryReader } from "@/components/story/reader";

export default function AppPage() {
  const { status, title, totalPages, pages, error, generate, reset } =
    useStoryGeneration();

  const story = { status, title, totalPages, pages, error };
  const hasPages = pages.length > 0;
  const firstPageImageReady = hasPages && !!pages[0].imageUrl;
  const firstTwoAudioReady =
    hasPages &&
    !!pages[0]?.audioUrl &&
    (pages.length < 2 || !!pages[1]?.audioUrl);
  const readyToRead = firstPageImageReady && firstTwoAudioReady;
  const showOverlay = status === "generating" && !readyToRead;

  // Show reader once we have pages (complete or generating)
  if (hasPages) {
    return (
      <>
        <StoryReader story={story} onClose={reset} />
        {showOverlay && <GeneratingOverlay />}
      </>
    );
  }

  // Show overlay before any pages arrive
  if (status === "generating") {
    return <GeneratingOverlay />;
  }

  return (
    <div className="flex min-h-full items-center justify-center py-12">
      <CreationForm onSubmit={generate} disabled={false} />

      {status === "error" && error && (
        <div className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-xl border border-destructive/20 bg-destructive/10 px-6 py-3 text-sm text-destructive">
          {error}
        </div>
      )}
    </div>
  );
}
