"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { getPreloadedAudio } from "./use-audio-preloader";

interface UsePageAudioReturn {
  isPlaying: boolean;
  isLoading: boolean;
  error: string | null;
  play: () => void;
  pause: () => void;
  toggle: () => void;
}

export function usePageAudio(text: string, preloadedUrl?: string | null): UsePageAudioReturn {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const blobUrlRef = useRef<string | null>(null);

  // Cleanup on unmount or text change
  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
      if (blobUrlRef.current) {
        URL.revokeObjectURL(blobUrlRef.current);
        blobUrlRef.current = null;
      }
    };
  }, [text]);

  const createAudioElement = useCallback((url: string, ownsUrl: boolean): HTMLAudioElement => {
    if (ownsUrl) {
      if (blobUrlRef.current) URL.revokeObjectURL(blobUrlRef.current);
      blobUrlRef.current = url;
    }

    const el = new Audio(url);
    audioRef.current = el;
    el.addEventListener("ended", () => setIsPlaying(false));
    el.addEventListener("error", () => {
      setIsPlaying(false);
      setError("Audio playback failed");
    });
    return el;
  }, []);

  const fetchAudio = useCallback(async (): Promise<HTMLAudioElement | null> => {
    // Check prop-level preloaded URL first (from state), then cache
    const cached = preloadedUrl || getPreloadedAudio(text);
    if (cached) {
      return createAudioElement(cached, false);
    }

    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch("/api/stories/audio", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text }),
      });

      if (!response.ok) {
        const err = await response.json().catch(() => ({}));
        throw new Error(err.error || "Audio generation failed");
      }

      const { audio } = await response.json();
      const bytes = Uint8Array.from(atob(audio), (c) => c.charCodeAt(0));
      const blob = new Blob([bytes], { type: "audio/wav" });
      const url = URL.createObjectURL(blob);

      return createAudioElement(url, true);
    } catch (err) {
      setError((err as Error).message);
      return null;
    } finally {
      setIsLoading(false);
    }
  }, [text, preloadedUrl, createAudioElement]);

  const play = useCallback(async () => {
    let audio = audioRef.current;

    if (!audio) {
      audio = await fetchAudio();
      if (!audio) return;
    }

    try {
      await audio.play();
      setIsPlaying(true);
    } catch {
      setError("Could not play audio");
    }
  }, [fetchAudio]);

  const pause = useCallback(() => {
    audioRef.current?.pause();
    setIsPlaying(false);
  }, []);

  const toggle = useCallback(() => {
    if (isPlaying) {
      pause();
    } else {
      play();
    }
  }, [isPlaying, play, pause]);

  return { isPlaying, isLoading, error, play, pause, toggle };
}
