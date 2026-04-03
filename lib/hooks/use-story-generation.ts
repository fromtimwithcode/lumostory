"use client";

import { useCallback, useRef, useState } from "react";
import type {
  ClientStoryState,
  SSEEvent,
  StoryOptions,
  ClientPage,
} from "@/lib/types/story";
import { initialStoryState } from "@/lib/types/story";
import { preloadAudio } from "./use-audio-preloader";

function applyEvent(
  state: ClientStoryState,
  event: SSEEvent
): ClientStoryState {
  switch (event.type) {
    case "story-meta":
      return {
        ...state,
        title: event.title,
        totalPages: event.totalPages,
      };

    case "page-text": {
      const newPage: ClientPage = {
        pageNumber: event.pageNumber,
        text: event.text,
        imagePrompt: event.imagePrompt,
        imageUrl: null,
        imageLoading: true,
        audioUrl: null,
      };
      return {
        ...state,
        pages: [...state.pages, newPage].sort(
          (a, b) => a.pageNumber - b.pageNumber
        ),
      };
    }


    case "page-image":
      return {
        ...state,
        pages: state.pages.map((p) =>
          p.pageNumber === event.pageNumber
            ? { ...p, imageUrl: event.imageUrl, imageLoading: false }
            : p
        ),
      };

    case "complete":
      return {
        ...state,
        status: "complete",
        pages: state.pages.map((p) =>
          p.imageLoading ? { ...p, imageLoading: false } : p
        ),
      };

    case "error":
      return {
        ...state,
        status: "error",
        error: event.message,
      };

    default:
      return state;
  }
}

export function useStoryGeneration() {
  const [state, setState] = useState<ClientStoryState>(initialStoryState);
  const abortRef = useRef<AbortController | null>(null);

  const generate = useCallback(async (options: StoryOptions) => {
    // Abort any existing generation
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    setState({ ...initialStoryState, status: "generating" });

    try {
      const response = await fetch("/api/stories/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(options),
        signal: controller.signal,
      });

      if (!response.ok) {
        const err = await response.json().catch(() => ({}));
        setState((s) => ({
          ...s,
          status: "error",
          error: err.error || `Request failed (${response.status})`,
        }));
        return;
      }

      const reader = response.body?.getReader();
      if (!reader) {
        setState((s) => ({
          ...s,
          status: "error",
          error: "No response stream",
        }));
        return;
      }

      const decoder = new TextDecoder();
      let buffer = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split("\n");
        // Keep the last potentially incomplete line
        buffer = lines.pop() || "";

        for (const line of lines) {
          const trimmed = line.trim();
          if (!trimmed.startsWith("data: ")) continue;

          try {
            const event: SSEEvent = JSON.parse(trimmed.slice(6));
            setState((prev) => applyEvent(prev, event));

            // Preload audio for pages 1-2 immediately so it's ready before loader dismisses
            // Race with a 10s timeout so the loader isn't blocked forever if TTS fails
            if (event.type === "page-text" && event.pageNumber <= 2) {
              const pageNum = event.pageNumber;
              const timeout = new Promise<null>((r) => setTimeout(() => r(null), 10_000));
              Promise.race([preloadAudio(event.text), timeout]).then((url) => {
                // Set audioUrl even if null — signals "done trying" so loader can proceed
                setState((prev) => ({
                  ...prev,
                  pages: prev.pages.map((p) =>
                    p.pageNumber === pageNum
                      ? { ...p, audioUrl: url ?? "skip" }
                      : p
                  ),
                }));
              });
            }
          } catch {
            // Skip malformed lines
          }
        }
      }
    } catch (err) {
      if ((err as Error).name === "AbortError") return;
      setState((s) => ({
        ...s,
        status: "error",
        error: (err as Error).message || "Connection failed",
      }));
    }
  }, []);

  const reset = useCallback(() => {
    abortRef.current?.abort();
    abortRef.current = null;
    setState(initialStoryState);
  }, []);

  return {
    ...state,
    generate,
    reset,
  };
}
