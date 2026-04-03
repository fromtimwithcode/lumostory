"use client";

import { useEffect, useRef } from "react";

// Shared cache: page text → blob URL (persists across re-renders)
const audioCache = new Map<string, string>();
const inflightPromises = new Map<string, Promise<string | null>>();

async function fetchAudioForText(text: string): Promise<string | null> {
  if (audioCache.has(text)) return audioCache.get(text)!;
  if (inflightPromises.has(text)) return inflightPromises.get(text)!;

  const promise = (async () => {
    try {
      const res = await fetch("/api/stories/audio", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text }),
      });

      if (!res.ok) return null;

      const { audio } = await res.json();
      const bytes = Uint8Array.from(atob(audio), (c) => c.charCodeAt(0));
      const blob = new Blob([bytes], { type: "audio/wav" });
      const url = URL.createObjectURL(blob);
      audioCache.set(text, url);
      return url;
    } catch {
      return null;
    } finally {
      inflightPromises.delete(text);
    }
  })();

  inflightPromises.set(text, promise);
  return promise;
}

/**
 * Preload audio and return the blob URL (or null on failure).
 * Deduplicates concurrent calls for the same text.
 */
export function preloadAudio(text: string): Promise<string | null> {
  return fetchAudioForText(text);
}

/**
 * Preloads audio for all provided page texts in the background.
 * Call this at the reader level with all page texts.
 */
export function useAudioPreloader(texts: string[]) {
  const startedRef = useRef(new Set<string>());

  useEffect(() => {
    for (const text of texts) {
      if (!text || startedRef.current.has(text)) continue;
      startedRef.current.add(text);
      // Stagger requests slightly to avoid hammering the API
      const delay = startedRef.current.size * 200;
      setTimeout(() => fetchAudioForText(text), delay);
    }
  }, [texts]);
}

/**
 * Get a preloaded audio blob URL, if available.
 */
export function getPreloadedAudio(text: string): string | null {
  return audioCache.get(text) ?? null;
}
